import { isListingBadge } from "@/lib/listings/listing-badge";
import { isCondition } from "@/lib/listings/listing-condition";
import { LISTING_IMAGES_BUCKET } from "@/lib/listings/listing-images";
import type { createClient } from "@/lib/supabase/server";
import type { Listing } from "@/types/listing";

// What a query must select for its rows to become listing cards.
export const LISTING_CARD_COLUMNS =
  "id, public_id, brand, price_cents, condition, title, size, badge, listing_images!inner(storage_path), profiles!inner(status)";

type ListingCardRow = {
  id: number;
  public_id: string;
  brand: string;
  price_cents: number;
  condition: string;
  title: string;
  size: string;
  badge: string | null;
  listing_images: { storage_path: string }[];
};

// A row a card cannot show is left out.
export const toListings = (
  supabase: Awaited<ReturnType<typeof createClient>>,
  rows: ListingCardRow[],
): Listing[] =>
  rows.flatMap((row) => {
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
