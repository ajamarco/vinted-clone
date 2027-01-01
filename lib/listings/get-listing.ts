import { cache } from "react";

import { isListingBadge } from "@/lib/listings/listing-badge";
import { isCondition } from "@/lib/listings/listing-condition";
import { LISTING_IMAGES_BUCKET } from "@/lib/listings/listing-images";
import { createClient } from "@/lib/supabase/server";
import type { Condition, ListingBadge, ListingPhoto } from "@/types/listing";

type PublicListing = {
  publicId: string;
  title: string;
  brand: string;
  priceCents: number;
  badge: ListingBadge | null;
  size: string;
  material: string | null;
  category: string;
  condition: Condition | null;
  tags: string[];
  // For finding the seller's other listings. Never shown.
  sellerId: string;
  sellerName: string;
  description: string;
  // In position order, so the first is the main photo.
  photos: ListingPhoto[];
};

// Returns null when there is no public listing with this code, and throws when
// the read fails, so a failure is never shown as "not found". Cached so that
// the page and its tab title share one read per request.
export const getListing = cache(
  async (publicId: string): Promise<PublicListing | null> => {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("listings")
      .select(
        "public_id, seller_id, title,brand, price_cents, badge, size, condition, tags, description, material, categories!inner(name), listing_images(storage_path, alt_text),profiles!inner(status, display_name)",
      )
      .eq("public_id", publicId)
      .eq("status", "active")
      .eq("profiles.status", "active")
      .order("position", { referencedTable: "listing_images" })
      .maybeSingle();

    if (error) {
      throw new Error("Could not read the listing", { cause: error });
    }

    if (data === null) {
      return null;
    }

    return {
      publicId: data.public_id,
      title: data.title,
      brand: data.brand,
      priceCents: data.price_cents,
      badge:
        data.badge !== null && isListingBadge(data.badge) ? data.badge : null,
      size: data.size,
      material: data.material,
      category: data.categories.name,
      condition: isCondition(data.condition) ? data.condition : null,
      tags: data.tags,
      sellerId: data.seller_id,
      sellerName: data.profiles.display_name,
      description: data.description,
      photos: data.listing_images.map((image) => ({
        url: supabase.storage
          .from(LISTING_IMAGES_BUCKET)
          .getPublicUrl(image.storage_path).data.publicUrl,
        alt: image.alt_text,
      })),
    };
  },
);
