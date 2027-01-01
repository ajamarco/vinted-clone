import { Fragment, type ReactElement } from "react";

import type { Condition } from "@/types/listing";

type ItemSpecsProps = {
  brand: string | null;
  size: string | null;
  condition: Condition | null;
};

type Row = {
  label: string;
  value: string;
};

export const ItemSpecs = ({
  brand,
  size,
  condition,
}: ItemSpecsProps): ReactElement => {
  const rows: Row[] = [
    { label: "Brand", value: brand ?? "Unbranded" },
    ...(size ? [{ label: "Size", value: size }] : []),
    ...(condition ? [{ label: "Condition", value: condition }] : []),
  ];

  return (
    <div className="min-w-0 grow basis-95">
      <h2 className="mb-4 text-2xl font-bold">Item details</h2>
      {/* The design's 1 to 1.4 column split has no standard Tailwind step. */}
      <dl className="border-border grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] border-t">
        {rows.map((row) => (
          <Fragment key={row.label}>
            <dt className="border-border text-text-muted border-b py-3">
              {row.label}
            </dt>
            <dd className="border-border border-b py-3 font-semibold break-words">
              {row.value}
            </dd>
          </Fragment>
        ))}
      </dl>
    </div>
  );
};
