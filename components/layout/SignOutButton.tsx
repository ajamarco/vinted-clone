import type { ReactElement } from "react";

import { signOut } from "@/lib/auth/actions";

type SignOutButtonProps = {
  className: string;
};

export const SignOutButton = ({
  className,
}: SignOutButtonProps): ReactElement => {
  return (
    <form action={signOut}>
      <button type="submit" className={className}>
        Sign out
      </button>
    </form>
  );
};
