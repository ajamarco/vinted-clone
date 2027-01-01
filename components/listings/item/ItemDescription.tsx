import type { ReactElement } from "react";

type ItemDescriptionProps = {
  description: string;
};

export const ItemDescription = ({
  description,
}: ItemDescriptionProps): ReactElement => {
  return (
    <div className="min-w-0 grow basis-95">
      {/* The mobile design's 22px heading has no standard Tailwind size. */}
      <h2 className="mb-3 text-[22px] font-bold md:mb-4 md:text-2xl">
        Description
      </h2>
      {/* The design's 60-character line length has no standard Tailwind step. */}
      <p className="max-w-[60ch] break-words whitespace-pre-line">
        {description.trim() === "" ? "No description" : description}
      </p>
    </div>
  );
};
