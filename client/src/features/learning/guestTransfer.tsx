import { useState } from "react";
import type { User } from "../../../../drizzle/schema";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";
import type { StarterLessonProof } from "@shared/starterLesson";

const TRANSFER_KEY = "turkce-akademi-guest-transfer-v1";
const OLD_SAMPLE_KEY = "turkce-akademi-a1-sample-complete";

export function hasLegacyGuestSample(): boolean {
  try { return localStorage.getItem(OLD_SAMPLE_KEY) === "1"; } catch { return false; }
}

export function clearLegacyGuestSample(): void {
  try { localStorage.removeItem(OLD_SAMPLE_KEY); } catch {}
}

type PendingTransfer = {
  transferId: string;
  loginNonce: string;
};

function readPendingTransfer(): PendingTransfer | null {
  try {
    const value: unknown = JSON.parse(sessionStorage.getItem(TRANSFER_KEY) ?? "null");
    if (!value || typeof value !== "object") return null;
    const transfer = value as Record<string, unknown>;
    return typeof transfer.transferId === "string" &&
      /^[a-f0-9]{64}$/.test(transfer.transferId) &&
      typeof transfer.loginNonce === "string" &&
      /^[0-9a-f-]{36}$/i.test(transfer.loginNonce)
      ? { transferId: transfer.transferId, loginNonce: transfer.loginNonce }
      : null;
  } catch {
    return null;
  }
}

export function useGuestTransfer() {
  const utils = trpc.useUtils();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const prepare = trpc.lessonProgress.prepareGuest.useMutation();
  const claim = trpc.lessonProgress.claimGuest.useMutation();

  async function saveGuest(proof: StarterLessonProof) {
    clearLegacyGuestSample();
    setSaving(true);
    setError(null);
    try {
      const loginNonce = crypto.randomUUID();
      const { transferId } = await prepare.mutateAsync({ proof: { ...proof, answer: "Merhaba", finalAnswer: "Merhaba", fill: proof.fill.trim().toLowerCase(), roleAnswers: proof.roleAnswers, productionChecked: true, canDoChecked: true }, loginNonce });
      sessionStorage.setItem(TRANSFER_KEY, JSON.stringify({ transferId, loginNonce }));
      startLogin("/ogrenci-paneli?sample=save", loginNonce);
    } catch {
      setError("We could not prepare your progress transfer. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function claimGuest(account: User) {
    const pending = readPendingTransfer();
    if (!pending) return false;
    try {
      await claim.mutateAsync({ transferId: pending.transferId, expectedUserId: account.id });
      sessionStorage.removeItem(TRANSFER_KEY);
      await utils.lessonProgress.mine.invalidate();
      return true;
    } catch {
      setError("We could not confirm this progress transfer. Sign in with the same account and try again.");
      return false;
    }
  }

  function cancel() {
    sessionStorage.removeItem(TRANSFER_KEY);
    setError(null);
  }

  return { saveGuest, claimGuest, cancel, saving, error };
}

export function GuestTransferPrompt({ account }: { account: User }) {
  const { claimGuest, cancel, error } = useGuestTransfer();
  const pending = readPendingTransfer();
  const [status, setStatus] = useState("");

  if (!pending) return null;

  return <section className="learning-status" aria-labelledby="guest-transfer-title">
    <h2 id="guest-transfer-title">Save your sample lesson</h2>
    <p>Confirm that you want to add it to {account.name || "this account"}.</p>
    {error && <p role="alert">{error}</p>}
    {status && <p role="status">{status}</p>}
    <button className="button button-primary" type="button" onClick={async () => {
      if (await claimGuest(account)) setStatus("Your sample lesson is saved to this account.");
    }}>Save to this account</button>
    <button className="button button-light" type="button" onClick={() => { cancel(); setStatus("Transfer cancelled."); }}>Cancel</button>
  </section>;
}
