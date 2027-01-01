import { Fragment, type ReactElement } from "react";

import type { Condition } from "@/types/listing";

type ItemSpecsProps = {
  category: string;
  brand: string;
  size: string;
  condition: Condition | null;
  material: string | null;
};

type Row = {
  label: string;
  value: string;
};

export const ItemSpecs = ({
  category,
  brand,
  size,
  condition,
  material,
}: ItemSpecsProps): ReactElement => {
  const rows: Row[] = [
    { label: "Category", value: category },
    { label: "Brand", value: brand },
    { label: "Size", value: size },
    ...(condition ? [{ label: "Condition", value: condition }] : []),
    ...(material ? [{ label: "Material", value: material }] : []),
  ];

  return (
    <div className="min-w-0 grow basis-95">
      {/* The mobile design's 22px heading and 15px text have no standard
          Tailwind sizes. */}
      <h2 className="mb-3 text-[22px] font-bold md:mb-4 md:text-2xl">
        Item details
      </h2>
      {/* The design's 1 to 1.4 column split has no standard Tailwind step. */}
      <dl className="border-border grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] border-t max-md:text-[15px]">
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
