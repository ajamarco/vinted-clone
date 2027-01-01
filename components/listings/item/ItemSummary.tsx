import type { ReactElement } from "react";

import { Badge } from "@/components/ui/badge";
import { Tag } from "@/components/ui/Tag";
import { formatGbpPrice } from "@/lib/listings/format-gbp-price";
import { BADGE_LABELS } from "@/lib/listings/listing-badge";
import { CONDITION_LABELS } from "@/lib/listings/listing-condition";
import type { Condition, ListingBadge } from "@/types/listing";

type ItemSummaryProps = {
  title: string;
  brand: string;
  priceCents: number;
  size: string;
  condition: Condition | null;
  tags: string[];
  badge: ListingBadge | null;
};

type Chip = {
  key: string;
  label: string;
};

export const ItemSummary = ({
  title,
  brand,
  priceCents,
  size,
  condition,
  tags,
  badge,
}: ItemSummaryProps): ReactElement => {
  // A tag may read the same as the size or condition, so keys name the source.
  const chips: Chip[] = [
    { key: "size", label: size },
    ...(condition
      ? [{ key: "condition", label: CONDITION_LABELS[condition] }]
      : []),
    ...tags.map((tag) => ({ key: `tag-${tag}`, label: tag })),
  ];

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <div>
        <div className="flex items-center gap-2">
          {/* From 768px up, the badge is on the photo instead. */}
          {badge !== null && (
            <Badge variant={badge} className="md:hidden">
              {BADGE_LABELS[badge]}
            </Badge>
          )}
          {/* The design's 0.04em letter spacing has no standard Tailwind step. */}
          <p className="text-text-muted min-w-0 text-sm font-semibold tracking-[0.04em] break-words uppercase">
            {brand}
          </p>
        </div>
        {/* The design's fluid title size and -0.01em spacing have no tokens. */}
        <h1 className="mt-1 text-[clamp(1.75rem,2.2vw+1rem,2.5rem)] font-bold tracking-[-0.01em] break-words">
          {title}
        </h1>
      </div>
      <div className="flex flex-col gap-1">
        <p className="font-heading text-section max-md:text-section-sm font-bold">
          {formatGbpPrice(priceCents)}
        </p>
        <p className="text-text-muted text-sm">
          + postage · Buyer protection included
        </p>
      </div>
      <ul aria-label="About this item" className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <li key={chip.key}>
            <Tag>{chip.label}</Tag>
          </li>
        ))}
      </ul>
    </div>
  );
};
