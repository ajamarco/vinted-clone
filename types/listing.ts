export type Condition = "New with tags" | "Like new" | "Very good" | "Good";

export type ListingBadge = "new" | "sale";

export type Listing = {
  id: number;
  imageUrl: string;
  brand: string | null;
  priceCents: number;
  condition: Condition;
  title: string;
  size: string | null;
  badge?: ListingBadge;
};
