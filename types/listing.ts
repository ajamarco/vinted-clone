export type Condition = "New with tags" | "Like new" | "Very good" | "Good";

export type ListingBadge = "new" | "sale";

export type ListingPhoto = {
  url: string;
  alt: string | null;
};

export type Listing = {
  id: number;
  publicId: string;
  imageUrl: string;
  brand: string | null;
  priceCents: number;
  condition: Condition;
  title: string;
  size: string | null;
  badge?: ListingBadge;
};
