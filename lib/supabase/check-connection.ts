import { getSupabaseEnv } from "./env";

export type SupabaseConnectionResult =
  { ok: true } | { ok: false; reason: string };

const REQUEST_TIMEOUT_MS = 5000;

// Calls the Supabase auth health endpoint, which works with an empty database.
// Never throws. The reason is for server logs only and must not be sent to visitors.
export const checkSupabaseConnection =
  async (): Promise<SupabaseConnectionResult> => {
    try {
      const { url, publishableKey } = getSupabaseEnv();
      const response = await fetch(`${url}/auth/v1/health`, {
        headers: { apikey: publishableKey },
        cache: "no-store",
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      if (!response.ok) {
        return {
          ok: false,
          reason: `Supabase responded with status ${response.status}`,
        };
      }
      return { ok: true };
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.startsWith("Missing environment")
      ) {
        return { ok: false, reason: error.message };
      }
      return { ok: false, reason: "Could not reach Supabase" };
    }
  };
