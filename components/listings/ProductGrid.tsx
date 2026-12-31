import type { ReactElement } from "react";

import { GridCard } from "@/components/listings/GridCard";
import { getItemPath } from "@/lib/listings/item-path";
import type { Listing } from "@/types/listing";

type ProductGridProps = Readonly<{
  listings: readonly Listing[];
}>;

export const ProductGrid = ({ listings }: ProductGridProps): ReactElement => {
  if (listings.length === 0) {
    return (
      <p className="text-text-muted py-8 text-center" role="status">
        No featured listings are available right now.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-4 md:gap-6 lg:grid-cols-4">
      {listings.map((item) => (
        <li key={item.id}>
          <GridCard
            href={getItemPath(item.publicId, item.title)}
            imageUrl={item.imageUrl}
            brand={item.brand}
            priceCents={item.priceCents}
            condition={item.condition}
            title={item.title}
            size={item.size}
            badge={item.badge}
          />
        </li>
      ))}
    </ul>
  );
};
