import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

import { getSupabaseEnv } from "./env";

export const createClient = (): SupabaseClient => {
  const { url, publishableKey } = getSupabaseEnv();
  return createBrowserClient(url, publishableKey);
};
