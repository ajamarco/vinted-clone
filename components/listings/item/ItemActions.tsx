import type { ReactElement } from "react";

import { SaveButton } from "@/components/listings/item/SaveButton";
import { Button } from "@/components/ui/button";

// The desktop buttons; phones have ItemBuyBar. None of them does anything yet.
export const ItemActions = (): ReactElement => {
  return (
    <div className="flex flex-col gap-3 max-md:hidden">
      <div className="flex gap-3">
        <Button type="button" className="flex-1">
          Buy now
        </Button>
        {/* The design's 1.5px border has no standard Tailwind width. */}
        <SaveButton className="border-primary hover:bg-surface rounded-md border-[1.5px] transition-colors duration-200" />
      </div>
      <Button type="button" variant="secondary">
        Make an offer
      </Button>
    </div>
  );
};
