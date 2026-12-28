import type { Express, Request, Response } from "express";
import { inspect } from "node:util";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { COOKIE_NAME, OAUTH_STATE_COOKIE, ONE_YEAR_MS, encodeOAuthState } from "../shared/const";
import { registerOAuthRoutes } from "./_core/oauth";

const sdk = vi.hoisted(() => ({
  exchangeCodeForToken: vi.fn(),
  getUserInfo: vi.fn(),
  createSessionToken: vi.fn(),
}));
const upsertUser = vi.hoisted(() => vi.fn());
vi.mock("./_core/sdk", () => ({ sdk }));
vi.mock("./db", () => ({ upsertUser }));

const nonce = "test-browser-nonce";
const redirectUri = "https://academy.example.test/api/oauth/callback";
const state = encodeOAuthState({ redirectUri, nonce, returnPath: "/learn?unit=2" });
const code = "test-auth-code";

// Exercise the registered handler directly, without binding a port.
async function callback(query: Request["query"], cookieNonce = nonce) {
  let handle!: (req: Request, res: Response) => Promise<void>;
  const get = vi.fn((_path: string, handler: typeof handle) => { handle = handler; });
  registerOAuthRoutes({ get } as unknown as Express);
  expect(get).toHaveBeenCalledWith("/api/oauth/callback", expect.any(Function));
  const req = { query, headers: { cookie: `${OAUTH_STATE_COOKIE}=${cookieNonce}` } };
  const res = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn(),
    clearCookie: vi.fn(),
    cookie: vi.fn(),
    redirect: vi.fn(),
  };
  await handle(req as Request, res as unknown as Response);
  return res;
}

beforeEach(() => {
  vi.resetAllMocks();
  sdk.exchangeCodeForToken.mockResolvedValue({ accessToken: "test-access-token" });
  sdk.getUserInfo.mockResolvedValue({
    openId: "provider-user",
    name: "Example",
    email: "user@example.test",
    platform: "test-provider",
  });
  sdk.createSessionToken.mockResolvedValue("test-session-token");
});
afterEach(() => { vi.restoreAllMocks(); });

describe("OAuth callback with isolated provider and database", () => {
  it("binds the session to the provider account and restores the local path", async () => {
    const res = await callback({ code, state, openId: "query-user" });
    expect(res.clearCookie).toHaveBeenCalledWith(OAUTH_STATE_COOKIE, {
      path: "/", secure: true, sameSite: "none",
    });
    expect(sdk.exchangeCodeForToken).toHaveBeenCalledWith(code, state);
    expect(sdk.getUserInfo).toHaveBeenCalledWith("test-access-token");
    expect(upsertUser).toHaveBeenCalledWith({
      openId: "provider-user", name: "Example", email: "user@example.test",
      loginMethod: "test-provider", lastSignedIn: expect.any(Date),
    });
    expect(sdk.createSessionToken).toHaveBeenCalledWith("provider-user", {
      name: "Example", expiresInMs: ONE_YEAR_MS,
    });
    expect(res.cookie).toHaveBeenCalledWith(COOKIE_NAME, "test-session-token", {
      path: "/", secure: true, httpOnly: true, sameSite: "none", maxAge: ONE_YEAR_MS,
    });
    expect(res.redirect).toHaveBeenCalledWith(302, "/learn?unit=2");
  });

  it.each(["//elsewhere.example.test", "/\\elsewhere.example.test", "https://elsewhere.example.test"])(
    "falls back to the homepage for an external return path %s", async returnPath => {
      const res = await callback({ code, state: encodeOAuthState({ redirectUri, nonce, returnPath }) });
      expect(res.redirect).toHaveBeenCalledWith(302, "/");
    }
  );

  it.each([
    [{ error: "access_denied", state }, nonce, 400],
    [{ code }, nonce, 400],
    [{ code, state: "!" }, nonce, 403],
    [{ code, state }, "other-browser", 403],
    [{ code, state }, "", 403],
  ] as const)("rejects a cancelled or invalid callback before token exchange %#", async (query, cookie, status) => {
    const res = await callback(query, cookie);
    expect(res.status).toHaveBeenCalledWith(status);
    expect(sdk.exchangeCodeForToken).not.toHaveBeenCalled();
    expect(upsertUser).not.toHaveBeenCalled();
    expect(sdk.createSessionToken).not.toHaveBeenCalled();
    expect(res.cookie).not.toHaveBeenCalled();
    expect(res.redirect).not.toHaveBeenCalled();
  });

  it("requires an account identifier before writing a user or issuing a session", async () => {
    sdk.getUserInfo.mockResolvedValue({ email: "user@example.test" });
    const res = await callback({ code, state });
    expect(res.status).toHaveBeenCalledWith(400);
    expect(upsertUser).not.toHaveBeenCalled();
    expect(sdk.createSessionToken).not.toHaveBeenCalled();
    expect(res.cookie).not.toHaveBeenCalled();
  });

  it("keeps provider error details out of logs and responses", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    sdk.exchangeCodeForToken.mockRejectedValue(new Error(`Failed to exchange ${code} for ${state}`));
    const res = await callback({ code, state });
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: "OAuth callback failed" });
    for (const value of [code, state]) {
      expect(inspect(log.mock.calls)).not.toContain(value);
    }
    expect(upsertUser).not.toHaveBeenCalled();
    expect(res.cookie).not.toHaveBeenCalled();
  });
});
