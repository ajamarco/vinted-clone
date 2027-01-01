import { LISTING_CARD_COLUMNS, toListings } from "@/lib/listings/to-listing";
import { createClient } from "@/lib/supabase/server";
import type { Listing } from "@/types/listing";

export const getFeaturedListings = async (): Promise<Listing[]> => {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("listings")
      .select(LISTING_CARD_COLUMNS)
      .eq("status", "active")
      .eq("profiles.status", "active")
      .eq("is_featured", true)
      .eq("listing_images.position", 0)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(10);

    if (error || data === null) {
      return [];
    }

    return toListings(supabase, data);
  } catch {
    return [];
  }
};
