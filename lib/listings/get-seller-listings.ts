import { LISTING_CARD_COLUMNS, toListings } from "@/lib/listings/to-listing";
import { createClient } from "@/lib/supabase/server";
import type { Listing } from "@/types/listing";

// The seller's newest public listings, without the one being viewed.
export const getSellerListings = async (
  sellerId: string,
  currentPublicId: string,
): Promise<Listing[]> => {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("listings")
      .select(LISTING_CARD_COLUMNS)
      .eq("seller_id", sellerId)
      .neq("public_id", currentPublicId)
      .eq("status", "active")
      .eq("profiles.status", "active")
      .eq("listing_images.position", 0)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(4);

    if (error || data === null) {
      return [];
    }

    return toListings(supabase, data);
  } catch {
    return [];
  }
};
