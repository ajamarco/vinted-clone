import type { ListingBadge } from "@/types/listing";

export const BADGE_LABELS: Record<ListingBadge, string> = {
  new: "New",
  sale: "Sale",
};

export const isListingBadge = (value: string): value is ListingBadge =>
  Object.hasOwn(BADGE_LABELS, value);
