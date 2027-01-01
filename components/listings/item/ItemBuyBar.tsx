import type { ReactElement } from "react";

import { Button } from "@/components/ui/button";
import { formatGbpPrice } from "@/lib/listings/format-gbp-price";

type ItemBuyBarProps = {
  priceCents: number;
};

// Stays at the bottom of a phone screen. The buttons do nothing yet.
export const ItemBuyBar = ({ priceCents }: ItemBuyBarProps): ReactElement => {
  return (
    // The design's upward shadow has no token.
    <div className="border-border bg-surface sticky bottom-0 z-10 flex flex-col gap-2 border-t px-4 py-3 shadow-[0_-4px_12px_rgba(59,47,42,0.06)] md:hidden">
      <p className="flex items-baseline gap-2">
        <span className="font-heading text-xl font-bold">
          {formatGbpPrice(priceCents)}
        </span>
        <span className="text-text-muted text-sm">+ postage</span>
      </p>
      <div className="flex gap-3">
        <Button type="button" variant="secondary" className="flex-1 px-3">
          Make an offer
        </Button>
        <Button type="button" className="flex-1 px-3">
          Buy now
        </Button>
      </div>
    </div>
  );
};
