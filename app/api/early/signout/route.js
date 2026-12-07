import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";
import { SESSION_COOKIE, sha256 } from "@/lib/early";

export const runtime = "nodejs";

// POST /api/early/signout: forgets this browser.
export async function POST(request) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (token) await createAdminClient().from("early_sessions").delete().eq("token_hash", sha256(token));
  const res = NextResponse.json({ ok: true });
  res.cookies.set({ name: SESSION_COOKIE, value: "", path: "/", maxAge: 0 });
  return res;
}
