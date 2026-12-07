import { NextResponse } from "next/server";
import { guardPublicForm } from "@/lib/public-form-guard";
import { createAdminClient } from "@/lib/supabase-admin";
import { newClaimCode, newLoginCode, normaliseEmail, sha256 } from "@/lib/early";
import { sendEarlyCodeEmail } from "@/lib/email";

export const runtime = "nodejs";

// POST /api/early/start { email, who: "student" | "under13" | "parent" }
//   Emails a six-digit sign-in code. For an under-13 the email is a parent's, and
//   the code (and anything after it) goes to the parent.
export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "expected json body" }, { status: 400 }); }
  if (!body || typeof body !== "object") return NextResponse.json({ error: "expected json body" }, { status: 400 });

  const guard = await guardPublicForm(request, body, "early-start", { perMinute: 3, perHour: 10, perDay: 20 });
  if (guard.blocked) {
    if (guard.silent) return NextResponse.json({ ok: true });
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429, headers: { "Retry-After": String(guard.retryAfterSeconds) } });
  }
  const email = normaliseEmail(body.email);
  if (!email) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  const who = ["student", "under13", "parent"].includes(body.who) ? body.who : null;
  if (!who) return NextResponse.json({ error: "Please tell us who's signing up." }, { status: 400 });

  const db = createAdminClient();
  let { data: c } = await db.from("early_collectors").select("id, signer, under_13").eq("email", email).maybeSingle();
  if (!c) {
    for (let i = 0; i < 4 && !c; i++) {
      const { data, error } = await db.from("early_collectors")
        .insert({ email, signer: who === "student" ? "student" : "parent", under_13: who === "under13", claim_code: newClaimCode() })
        .select("id, signer, under_13").single();
      if (data) c = data;
      else if (error?.code === "23505") {
        const again = await db.from("early_collectors").select("id, signer, under_13").eq("email", email).maybeSingle();
        if (again.data) c = again.data;
      } else if (error) { console.error("[early/start] insert", error.message); break; }
    }
  } else if (who === "under13" && !c.under_13) {
    await db.from("early_collectors").update({ under_13: true, signer: "parent" }).eq("id", c.id);
    c.under_13 = true;
  }
  if (!c) return NextResponse.json({ error: "Sorry, something went wrong. Please try again later." }, { status: 500 });

  const code = newLoginCode();
  await db.from("early_login_codes").insert({ collector_id: c.id, code_hash: sha256(`${c.id}:${code}`), expires_at: new Date(Date.now() + 15 * 60e3).toISOString() });
  try {
    await sendEarlyCodeEmail({ to: email, code, forChild: c.under_13 });
  } catch (e) {
    console.error("[early/start] email", e?.message || e);
    return NextResponse.json({ error: "We couldn't send the email. Please check the address and try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
