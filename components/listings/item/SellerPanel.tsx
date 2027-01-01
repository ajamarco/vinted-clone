import type { ReactElement } from "react";
import Link from "next/link";

import { UserIcon } from "@/components/ui/icons/UserIcon";

type SellerPanelProps = {
  name: string;
};

export const SellerPanel = ({ name }: SellerPanelProps): ReactElement => {
  return (
    <div className="border-border bg-surface flex items-center gap-3 rounded-lg border p-4 md:gap-4 md:px-6">
      <span className="bg-border flex size-11 shrink-0 items-center justify-center rounded-full md:size-12">
        <UserIcon />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold break-words">{name}</p>
        <p className="text-text-muted text-sm">No reviews yet</p>
      </div>
      {/* "#" until there is a seller profile page. */}
      <Link
        href="#"
        className="text-primary hover:text-primary-hover shrink-0 font-semibold underline underline-offset-3"
      >
        <span className="md:hidden">Profile</span>
        <span className="max-md:hidden">View profile</span>
      </Link>
    </div>
  );
};
