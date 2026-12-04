import type { ReactElement } from "react";
import Link from "next/link";

import { EmailField } from "@/components/auth/EmailField";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { Button } from "@/components/ui/button";

export const SignInForm = (): ReactElement => {
  return (
    <form noValidate className="flex flex-col gap-4">
      <EmailField id="sign-in-email" />
      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between">
          <label htmlFor="sign-in-password" className="text-sm font-semibold">
            Password
          </label>
          <Link
            href="#"
            className="text-sm font-semibold underline underline-offset-3"
          >
            Forgot password?
          </Link>
        </div>
        <PasswordInput
          id="sign-in-password"
          name="password"
          autoComplete="current-password"
          placeholder="Your password"
        />
      </div>
      <Button type="button" className="mt-2 w-full">
        Sign in
      </Button>
    </form>
  );
};
