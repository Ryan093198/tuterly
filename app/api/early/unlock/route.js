import { NextResponse } from "next/server";
import { guardPublicForm } from "@/lib/public-form-guard";
import { checkAnswer, collectorFromRequest, collectionFor, unlockFor } from "@/lib/early";

export const runtime = "nodejs";

// POST /api/early/unlock { chest, answer }
//   Checks the answer on the server. Right + signed in: the accessory is saved to the
//   collection. Right + not signed in: { right: true, saved: false } and the page asks
//   them to sign in, then calls this again.
export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "expected json body" }, { status: 400 }); }
  if (!body || typeof body !== "object") return NextResponse.json({ error: "expected json body" }, { status: 400 });

  const guard = await guardPublicForm(request, body, "early-unlock", { perMinute: 12, perHour: 80, perDay: 300 });
  if (guard.blocked) {
    if (guard.silent) return NextResponse.json({ right: false });
    return NextResponse.json({ error: "Too many tries. Take a breather and try again in a minute." }, { status: 429, headers: { "Retry-After": String(guard.retryAfterSeconds) } });
  }
  const { chest, right } = await checkAnswer(String(body.chest || ""), body.answer);
  if (!chest) return NextResponse.json({ error: "That chest doesn't exist." }, { status: 404 });
  if (!right) return NextResponse.json({ right: false });
  const me = await collectorFromRequest(request);
  if (!me) return NextResponse.json({ right: true, saved: false });
  await unlockFor(me, chest);
  return NextResponse.json({ right: true, saved: true, collection: await collectionFor(me) });
}
