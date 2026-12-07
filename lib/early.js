// Server side of the early collection on tuterly.app/early. See
// supabase/migrations/2026-12-07_early_collection.sql for the tables.
import crypto from "node:crypto";
import { createAdminClient } from "@/lib/supabase-admin";

export const SESSION_COOKIE = "tq_early";
const EARLY_BIRD_DAYS = 7;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const sha256 = (s) => crypto.createHash("sha256").update(String(s)).digest("hex");
export const normaliseEmail = (e) => {
  const v = typeof e === "string" ? e.trim().toLowerCase() : "";
  return v && v.length <= 254 && EMAIL_RE.test(v) ? v : null;
};

// "0.42", ".42", " 0,42 " and "0.420" are the same answer
export function normaliseAnswer(s) {
  let a = String(s || "").trim().replace(/\s+/g, "").replace(",", ".").replace(/^\+/, "");
  if (a.startsWith(".")) a = "0" + a;
  if (a.startsWith("-.")) a = "-0" + a.slice(1);
  if (a.includes(".")) a = a.replace(/0+$/, "").replace(/\.$/, "");
  return a.slice(0, 40);
}

// QUINN-7K3F: no 0/O or 1/I, so it reads cleanly off a screen
export function newClaimCode() {
  const A = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  const b = crypto.randomBytes(4);
  return "QUINN-" + Array.from(b, (x) => A[x % A.length]).join("");
}
export const newLoginCode = () => String(crypto.randomInt(0, 1000000)).padStart(6, "0");
export const newSessionToken = () => crypto.randomBytes(32).toString("base64url");

// The chests a visitor can see, newest first. Answers never leave the server.
export async function liveChests() {
  const { data, error } = await createAdminClient()
    .from("early_chests")
    .select("id, video, question, hint, item_key, item_name, item_emoji, item_line, opens_at")
    .eq("live", true)
    .lte("opens_at", new Date().toISOString())
    .order("opens_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function checkAnswer(chestId, answer) {
  const { data } = await createAdminClient().from("early_chests").select("id, answers, opens_at").eq("id", chestId).eq("live", true).maybeSingle();
  if (!data) return { chest: null, right: false };
  const a = normaliseAnswer(answer);
  return { chest: data, right: !!a && data.answers.map(normaliseAnswer).includes(a) };
}
export const isEarlyBird = (chest) => Date.now() - new Date(chest.opens_at).getTime() <= EARLY_BIRD_DAYS * 864e5;

// the collector behind the request's cookie, or null
export async function collectorFromRequest(request) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token || token.length > 100) return null;
  const db = createAdminClient();
  const { data } = await db.from("early_sessions").select("collector_id").eq("token_hash", sha256(token)).maybeSingle();
  if (!data) return null;
  const { data: c } = await db.from("early_collectors").select("id, email, signer, under_13, claim_code, verified_at").eq("id", data.collector_id).maybeSingle();
  if (!c?.verified_at) return null;
  db.from("early_sessions").update({ last_seen_at: new Date().toISOString() }).eq("token_hash", sha256(token)).then(() => {});
  return c;
}

export async function unlockFor(collector, chest) {
  await createAdminClient().from("early_unlocks").upsert(
    { collector_id: collector.id, chest_id: chest.id, early_bird: isEarlyBird(chest) },
    { onConflict: "collector_id,chest_id", ignoreDuplicates: true }
  );
}

// what the page shows: every live chest, marked unlocked or not, plus the claim code
export async function collectionFor(collector) {
  const chests = await liveChests();
  let unlocked = [];
  if (collector) {
    const { data } = await createAdminClient().from("early_unlocks").select("chest_id, early_bird").eq("collector_id", collector.id);
    unlocked = data || [];
  }
  const got = new Map(unlocked.map((u) => [u.chest_id, u]));
  return {
    signedIn: !!collector,
    claimCode: collector?.claim_code || null,
    email: collector ? maskEmail(collector.email) : null,
    items: chests.map((c) => ({
      chest: c.id, video: c.video, name: c.item_name, emoji: c.item_emoji, line: c.item_line,
      unlocked: got.has(c.id), earlyBird: !!got.get(c.id)?.early_bird,
    })),
  };
}
function maskEmail(e) { const [u, d] = e.split("@"); return `${u.slice(0, 2)}${"•".repeat(Math.max(1, u.length - 2))}@${d}`; }

export const sessionCookie = (token) => ({
  name: SESSION_COOKIE, value: token, httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 400,
});
