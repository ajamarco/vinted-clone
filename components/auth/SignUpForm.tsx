"use client";

import type { ReactElement } from "react";
import { useActionState } from "react";
import Link from "next/link";

import { AuthAlert } from "@/components/auth/AuthAlert";
import { EmailField } from "@/components/auth/EmailField";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { Button } from "@/components/ui/button";
import { signUp } from "@/lib/auth/actions";

const LEGAL_LINK_STYLES = "underline underline-offset-3";

export const SignUpForm = (): ReactElement => {
  const [state, formAction, isPending] = useActionState(signUp, undefined);
  // The hint is hidden while a password error shows, so the rule is not said twice.
  const passwordError = state?.errors?.password?.[0];

  return (
    <form action={formAction} noValidate className="flex flex-col gap-4">
      {state?.message ? <AuthAlert message={state.message} /> : null}
      <EmailField
        id="sign-up-email"
        error={state?.errors?.email?.[0]}
        defaultValue={state?.email}
      />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="sign-up-password" className="text-sm font-semibold">
          Password
        </label>
        <PasswordInput
          id="sign-up-password"
          name="password"
          autoComplete="new-password"
          placeholder="Create a password"
          error={passwordError}
          aria-describedby={passwordError ? undefined : "sign-up-password-hint"}
        />
        {passwordError ? null : (
          <p id="sign-up-password-hint" className="text-text-muted text-sm">
            Use at least 8 characters.
          </p>
        )}
      </div>
      <Button type="submit" disabled={isPending} className="mt-2 w-full">
        Create account
      </Button>
      <p className="text-text-muted text-sm">
        By continuing, you agree to our{" "}
        <Link href="#" className={LEGAL_LINK_STYLES}>
          Terms
        </Link>{" "}
        and{" "}
        <Link href="#" className={LEGAL_LINK_STYLES}>
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
};
