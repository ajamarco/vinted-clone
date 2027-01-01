import type { ReactElement } from "react";

type ItemDescriptionProps = {
  description: string;
};

export const ItemDescription = ({
  description,
}: ItemDescriptionProps): ReactElement => {
  return (
    <div className="min-w-0 grow basis-95">
      <h2 className="mb-4 text-2xl font-bold">Description</h2>
      {/* The design's 60-character line length has no standard Tailwind step. */}
      <p className="max-w-[60ch] break-words whitespace-pre-line">
        {description.trim() === "" ? "No description" : description}
      </p>
    </div>
  );
};
