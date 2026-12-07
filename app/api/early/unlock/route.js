import { NextResponse } from "next/server";
import { guardPublicForm } from "@/lib/public-form-guard";
import { collectorFromRequest, collectionFor, logAttempt, matchAnswer, unlockFor } from "@/lib/early";

export const runtime = "nodejs";

// POST /api/early/unlock { chest, answer }
//   chest is the video the page has selected; the answer is matched against EVERY live chest,
//   so a right answer from any video opens its own chest ({ chest: <id it opened> }).
//   Right + signed in: saved to the collection. Right + not signed in: { saved: false } and the
//   page asks them to sign in. Every attempt is logged anonymously (early_attempts).
export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "expected json body" }, { status: 400 }); }
  if (!body || typeof body !== "object") return NextResponse.json({ error: "expected json body" }, { status: 400 });

  const guard = await guardPublicForm(request, body, "early-unlock", { perMinute: 12, perHour: 80, perDay: 300 });
  if (guard.blocked) {
    if (guard.silent) return NextResponse.json({ right: false });
    return NextResponse.json({ error: "Too many tries. Take a breather and try again in a minute." }, { status: 429, headers: { "Retry-After": String(guard.retryAfterSeconds) } });
  }
  const picked = typeof body.chest === "string" ? body.chest.slice(0, 40) : "";
  const chest = await matchAnswer(body.answer);
  await logAttempt(chest?.id || picked || null, body.answer, !!chest);
  if (!chest) return NextResponse.json({ right: false });
  const me = await collectorFromRequest(request);
  if (!me) return NextResponse.json({ right: true, chest: chest.id, saved: false });
  await unlockFor(me, chest);
  return NextResponse.json({ right: true, chest: chest.id, saved: true, collection: await collectionFor(me) });
}
