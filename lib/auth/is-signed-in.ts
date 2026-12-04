import { createClient } from "@/lib/supabase/server";

// getClaims() validates the token. Never use getSession() on the server: it only
// reads the cookie and does not check it.
// Any failure counts as signed out, so the header can never throw.
export const isSignedIn = async (): Promise<boolean> => {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getClaims();

    return !error && Boolean(data?.claims);
  } catch {
    return false;
  }
};
