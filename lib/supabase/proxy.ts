import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import type { Database } from "@/types/database";

import { getSupabaseEnv } from "./env";

// Refreshes the Supabase session cookies. It never redirects and never blocks:
// if Supabase is unreachable or not configured, the request passes through unchanged.
export const updateSession = async (
  request: NextRequest,
): Promise<NextResponse> => {
  let response = NextResponse.next({ request });

  try {
    const { url, publishableKey } = getSupabaseEnv();

    const supabase = createServerClient<Database>(url, publishableKey, {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    });

    // Do not remove this call or put code before it. It validates the token and
    // triggers the cookie refresh above.
    await supabase.auth.getClaims();
  } catch {
    return NextResponse.next({ request });
  }

  return response;
};
