import { createClient } from "@/lib/supabase/server";
import type { Condition, Listing, ListingBadge } from "@/types/listing";

const CONDITIONS: readonly Condition[] = [
  "New with tags",
  "Like new",
  "Very good",
  "Good",
];
const LISTING_BADGES: readonly ListingBadge[] = ["new", "sale"];
const LISTING_IMAGES_BUCKET = "listing-images";

const isCondition = (value: string): value is Condition =>
  CONDITIONS.some((condition) => condition === value);

const isListingBadge = (value: string): value is ListingBadge =>
  LISTING_BADGES.some((badge) => badge === value);

export const getFeaturedListings = async (): Promise<Listing[]> => {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("listings")
      .select(
        "id, public_id, brand, price_cents, condition, title, size, badge, listing_images!inner(storage_path), profiles!inner(status)",
      )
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

    return data.flatMap((row) => {
      const coverImage = row.listing_images[0];

      if (
        !coverImage ||
        !isCondition(row.condition) ||
        (row.badge !== null && !isListingBadge(row.badge))
      ) {
        return [];
      }

      const {
        data: { publicUrl },
      } = supabase.storage
        .from(LISTING_IMAGES_BUCKET)
        .getPublicUrl(coverImage.storage_path);

      return [
        {
          id: row.id,
          publicId: row.public_id,
          imageUrl: publicUrl,
          brand: row.brand,
          priceCents: row.price_cents,
          condition: row.condition,
          title: row.title,
          size: row.size,
          ...(row.badge === null ? {} : { badge: row.badge }),
        },
      ];
    });
  } catch {
    return [];
  }
};
