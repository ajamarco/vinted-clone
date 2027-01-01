import type { ReactElement } from "react";
import Link from "next/link";

import { ChevronLeftIcon } from "@/components/ui/icons/ChevronLeftIcon";

// The phone layout's replacement for the breadcrumbs. A placeholder, like the
// last category there, until the category structure is decided.
export const ItemBackLink = (): ReactElement => {
  return (
    <Link
      href="#"
      className="text-primary hover:text-primary-hover inline-flex min-h-11 items-center gap-1 font-semibold md:hidden"
    >
      <ChevronLeftIcon />
      Subcategory
    </Link>
  );
};
