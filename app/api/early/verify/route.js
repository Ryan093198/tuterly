import { NextResponse } from "next/server";
import { guardPublicForm } from "@/lib/public-form-guard";
import { createAdminClient } from "@/lib/supabase-admin";
import { checkAnswer, collectionFor, newSessionToken, normaliseEmail, sessionCookie, sha256, unlockFor } from "@/lib/early";

export const runtime = "nodejs";

// POST /api/early/verify { email, code, chest?, answer? }
//   Checks the emailed code, signs the browser in (a long-lived cookie), puts the
//   collector on the app launch list, and saves the chest they just opened.
export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "expected json body" }, { status: 400 }); }
  if (!body || typeof body !== "object") return NextResponse.json({ error: "expected json body" }, { status: 400 });

  const guard = await guardPublicForm(request, body, "early-verify", { perMinute: 8, perHour: 40, perDay: 100 });
  if (guard.blocked) {
    if (guard.silent) return NextResponse.json({ error: "That code didn't work." }, { status: 400 });
    return NextResponse.json({ error: "Too many tries. Please wait a minute." }, { status: 429, headers: { "Retry-After": String(guard.retryAfterSeconds) } });
  }
  const email = normaliseEmail(body.email);
  const code = String(body.code || "").replace(/\D/g, "");
  if (!email || code.length !== 6) return NextResponse.json({ error: "Enter the 6-digit code from the email." }, { status: 400 });

  const db = createAdminClient();
  const { data: c } = await db.from("early_collectors").select("id, email, signer, under_13, claim_code, verified_at").eq("email", email).maybeSingle();
  if (!c) return NextResponse.json({ error: "That code didn't work." }, { status: 400 });
  const { data: lc } = await db.from("early_login_codes").select("id, code_hash, attempts, expires_at")
    .eq("collector_id", c.id).is("used_at", null).order("created_at", { ascending: false }).limit(1).maybeSingle();
  if (!lc || new Date(lc.expires_at) < new Date() || lc.attempts >= 5) {
    return NextResponse.json({ error: "That code has expired. Ask for a new one." }, { status: 400 });
  }
  if (lc.code_hash !== sha256(`${c.id}:${code}`)) {
    await db.from("early_login_codes").update({ attempts: lc.attempts + 1 }).eq("id", lc.id);
    return NextResponse.json({ error: "That code didn't work. Check the email and try again." }, { status: 400 });
  }
  await db.from("early_login_codes").update({ used_at: new Date().toISOString() }).eq("id", lc.id);
  if (!c.verified_at) {
    c.verified_at = new Date().toISOString();
    await db.from("early_collectors").update({ verified_at: c.verified_at }).eq("id", c.id);
  }
  // on the app launch list too (one row per email; an existing row is left as it is)
  const chestId = typeof body.chest === "string" ? body.chest.slice(0, 40) : "";
  await db.from("social_signups").insert({ email: c.email, role: c.signer, source_page: `/early${chestId ? "/" + chestId : ""}` }).then(() => {});

  if (chestId) {
    const { chest, right } = await checkAnswer(chestId, body.answer);
    if (chest && right) await unlockFor(c, chest);
  }
  const token = newSessionToken();
  await db.from("early_sessions").insert({ token_hash: sha256(token), collector_id: c.id });
  const res = NextResponse.json({ ok: true, collection: await collectionFor(c) });
  res.cookies.set(sessionCookie(token));
  return res;
}
