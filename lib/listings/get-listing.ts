import { cache } from "react";

import { createClient } from "@/lib/supabase/server";

type PublicListing = {
  publicId: string;
  title: string;
};

// Returns null when there is no public listing with this code, and throws when
// the read fails, so a failure is never shown as "not found". Cached so that
// the page and its tab title share one read per request.
export const getListing = cache(
  async (publicId: string): Promise<PublicListing | null> => {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("listings")
      .select("public_id, title, profiles!inner(status)")
      .eq("public_id", publicId)
      .eq("status", "active")
      .eq("profiles.status", "active")
      .maybeSingle();

    if (error) {
      throw new Error("Could not read the listing", { cause: error });
    }

    return data === null
      ? null
      : { publicId: data.public_id, title: data.title };
  },
);
