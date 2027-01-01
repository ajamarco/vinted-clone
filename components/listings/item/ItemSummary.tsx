import type { ReactElement } from "react";

import { Tag } from "@/components/ui/Tag";
import { formatGbpPrice } from "@/lib/listings/format-gbp-price";
import { CONDITION_LABELS } from "@/lib/listings/listing-condition";
import type { Condition } from "@/types/listing";

type ItemSummaryProps = {
  title: string;
  brand: string | null;
  priceCents: number;
  size: string | null;
  condition: Condition | null;
  tags: string[];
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
}: ItemSummaryProps): ReactElement => {
  // A tag may read the same as the size or condition, so keys name the source.
  const chips: Chip[] = [
    ...(size ? [{ key: "size", label: size }] : []),
    ...(condition
      ? [{ key: "condition", label: CONDITION_LABELS[condition] }]
      : []),
    ...tags.map((tag) => ({ key: `tag-${tag}`, label: tag })),
  ];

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
