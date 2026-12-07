import { NextResponse } from "next/server";
import { collectorFromRequest, collectionFor } from "@/lib/early";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/early/me: the collection (every live chest, unlocked or not) for whoever is signed in.
export async function GET(request) {
  try {
    const me = await collectorFromRequest(request);
    return NextResponse.json(await collectionFor(me));
  } catch (e) {
    console.error("[early/me]", e?.message || e);
    return NextResponse.json({ error: "Sorry, something went wrong." }, { status: 500 });
  }
}
