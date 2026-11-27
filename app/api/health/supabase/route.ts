import { NextResponse } from "next/server";

import { checkSupabaseConnection } from "@/lib/supabase/check-connection";

export const GET = async (): Promise<NextResponse> => {
  const result = await checkSupabaseConnection();

  return result.ok
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ ok: false }, { status: 503 });
};
