import type { ReactElement } from "react";
import Link from "next/link";

import { ProductGrid } from "@/components/listings/ProductGrid";
import type { Listing } from "@/types/listing";

type SellerListingsProps = {
  sellerName: string;
  listings: readonly Listing[];
};

export const SellerListings = ({
  sellerName,
  listings,
}: SellerListingsProps): ReactElement | null => {
  if (listings.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="seller-listings-title"
      className="border-border border-t py-8 md:pt-12 md:pb-16"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4 md:mb-8">
        {/* The mobile design's 22px heading has no standard Tailwind size. */}
        <h2
          id="seller-listings-title"
          className="font-heading md:text-section min-w-0 text-[22px] font-bold break-words"
        >
          More from {sellerName}
        </h2>
        {/* "#" until there is a seller profile page. */}
        <Link
          href="#"
          className="text-primary hover:text-primary-hover font-semibold underline underline-offset-3"
        >
          View all
        </Link>
      </div>
      <ProductGrid listings={listings} />
    </section>
  );
};
