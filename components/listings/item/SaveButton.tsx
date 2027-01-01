import type { ReactElement } from "react";

import { HeartIcon } from "@/components/ui/icons/HeartIcon";
import { cn } from "@/lib/utils";

type SaveButtonProps = {
  className?: string;
};

// Does nothing yet: there is nowhere to keep saved items.
export const SaveButton = ({ className }: SaveButtonProps): ReactElement => {
  return (
    <button
      type="button"
      aria-label="Save this item"
      className={cn(
        "text-primary flex min-h-11 w-11 shrink-0 cursor-pointer items-center justify-center",
        className,
      )}
    >
      <HeartIcon />
    </button>
  );
};
