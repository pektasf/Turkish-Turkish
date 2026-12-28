import "dotenv/config";
import express from "express";
import { createHash } from "node:crypto";
import { createServer } from "http";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { missingLoginSettings } from "./env";
import { publicPlatformScript } from "./publicConfig";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";

const PUBLIC_MUTATION_WINDOW_MS = 10 * 60 * 1000;
const PUBLIC_MUTATION_MAX_REQUESTS = 10;
const duplicatePayloads = new Map<string, number>();
const requestCounts = new Map<string, { count: number; resetAt: number }>();

function publicMutationGuard(req: express.Request, res: express.Response, next: express.NextFunction) {
  const route = req.path.endsWith("/applications.create") || req.path.endsWith("/testAttempts.create")
    ? req.path
    : null;
  if (!route) return next();

  const now = Date.now();
  for (const [key, expiresAt] of duplicatePayloads) {
    if (expiresAt <= now) duplicatePayloads.delete(key);
  }
  for (const [key, entry] of requestCounts) {
    if (entry.resetAt <= now) requestCounts.delete(key);
  }

  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const rateKey = `${ip}:${route}`;
  const current = requestCounts.get(rateKey);
  if (current && current.count >= PUBLIC_MUTATION_MAX_REQUESTS) {
    return res.status(429).json({ error: "Too many requests. Please try again later." });
  }
  requestCounts.set(rateKey, current && current.resetAt > now
    ? { count: current.count + 1, resetAt: current.resetAt }
    : { count: 1, resetAt: now + PUBLIC_MUTATION_WINDOW_MS });

  const payloadHash = createHash("sha256")
    .update(JSON.stringify(req.body ?? null))
    .digest("hex");
  const duplicateKey = `${ip}:${route}:${payloadHash}`;
  if (duplicatePayloads.has(duplicateKey)) {
    return res.status(409).json({ error: "Duplicate request." });
  }
  duplicatePayloads.set(duplicateKey, now + PUBLIC_MUTATION_WINDOW_MS);
  return next();
}

async function startServer() {
  const app = express();
  const server = createServer(app);
  // Public mutations only accept structured, bounded JSON; file uploads are not part of this surface.
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ limit: "256kb", extended: true }));
  const missing = missingLoginSettings();
  const loginAvailable = missing.length === 0;
  if (!loginAvailable) {
    console.warn(`[OAuth] Login unavailable. Missing settings: ${missing.join(", ")}`);
  }
  app.get("/api/health", (_req, res) => res.json({ status: "ok", loginAvailable }));
  app.get("/api/platform/config.js", (_req, res) => {
    res.set("Cache-Control", "no-store").type("application/javascript").send(publicPlatformScript());
  });
  if (loginAvailable) {
    registerOAuthRoutes(app);
  } else {
    app.get("/api/oauth/callback", (_req, res) => {
      res.status(503).json({ error: "Login is unavailable" });
    });
  }
  app.use("/api/trpc", publicMutationGuard);
  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const port = Number(process.env.PORT || "3000");
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid PORT");
  server.on("error", error => { console.error("Server failed:", error.message); process.exit(1); });
  server.listen(port, "0.0.0.0", () => console.log(`Server listening on port ${port}`));
}

startServer().catch(error => { console.error(error); process.exit(1); });
