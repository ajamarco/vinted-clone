import type { ReactElement } from "react";

import { formatGbpPrice } from "@/lib/listings/format-gbp-price";

type ItemSummaryProps = {
  title: string;
  brand: string | null;
  priceCents: number;
};

export const ItemSummary = ({
  title,
  brand,
  priceCents,
}: ItemSummaryProps): ReactElement => {
  return (
    <div className="flex min-w-0 grow basis-95 flex-col gap-6">
      <div>
        {/* The design's 0.04em letter spacing has no standard Tailwind step. */}
        <p className="text-text-muted text-sm font-semibold tracking-[0.04em] uppercase">
          {brand ?? "Unbranded"}
        </p>
        {/* The design's fluid title size and -0.01em spacing have no tokens. */}
        <h1 className="mt-1 text-[clamp(1.75rem,2.2vw+1rem,2.5rem)] font-bold tracking-[-0.01em] break-words">
          {title}
        </h1>
      </div>
      <p className="font-heading text-section font-bold">
        {formatGbpPrice(priceCents)}
      </p>
    </div>
  );
};
