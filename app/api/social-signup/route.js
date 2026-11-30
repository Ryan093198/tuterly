import { NextResponse } from "next/server";
import { guardPublicForm } from "@/lib/public-form-guard";
import { createAdminClient } from "@/lib/supabase-admin";
import { normaliseSocialSignup as normalise } from "@/lib/social-signups";

export const runtime = "nodejs";

// POST /api/social-signup
//   The early-access form on tuterly.app (home and /vault), from
//   components/global/GlobalWaitlist.jsx. Honeypot + per-IP rate limit, one
//   row per email in social_signups, and no email sent. A repeat sign-up
//   returns { ok: true, already: true }.

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "expected json body" }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "expected json body" }, { status: 400 });
  }

  const guard = await guardPublicForm(request, body, "social-signup", { perMinute: 3, perHour: 10, perDay: 20 });
  if (guard.blocked) {
    if (guard.silent) return NextResponse.json({ ok: true });
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(guard.retryAfterSeconds) } }
    );
  }

  const row = normalise(body);
  if (!row) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });

  const { error } = await createAdminClient().from("social_signups").insert(row);
  if (error) {
    // 23505 = unique violation on lower(email): already on the list.
    if (error.code === "23505") return NextResponse.json({ ok: true, already: true });
    console.error("[social-signup] insert failed", error.message);
    return NextResponse.json({ error: "Sorry, something went wrong. Please try again later." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
