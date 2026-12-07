import { NextResponse } from "next/server";
import { guardPublicForm } from "@/lib/public-form-guard";
import { createAdminClient } from "@/lib/supabase-admin";
import { newClaimCode, newLoginCode, normaliseEmail, sha256 } from "@/lib/early";
import { sendEarlyCodeEmail } from "@/lib/email";

export const runtime = "nodejs";

// POST /api/early/start { email }
//   Emails a six-digit sign-in code. There is no age question; collectors who signed up
//   through the old under-13 route keep their parent-worded email.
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

  const db = createAdminClient();
  let { data: c } = await db.from("early_collectors").select("id, signer, under_13").eq("email", email).maybeSingle();
  if (!c) {
    for (let i = 0; i < 4 && !c; i++) {
      const { data, error } = await db.from("early_collectors")
        .insert({ email, signer: "student", under_13: false, claim_code: newClaimCode() })
        .select("id, signer, under_13").single();
      if (data) c = data;
      else if (error?.code === "23505") {
        const again = await db.from("early_collectors").select("id, signer, under_13").eq("email", email).maybeSingle();
        if (again.data) c = again.data;
      } else if (error) { console.error("[early/start] insert", error.message); break; }
    }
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
