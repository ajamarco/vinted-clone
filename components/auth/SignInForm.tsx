"use client";

import type { ReactElement } from "react";
import { useActionState } from "react";
import Link from "next/link";

import { AuthAlert } from "@/components/auth/AuthAlert";
import { EmailField } from "@/components/auth/EmailField";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { Button } from "@/components/ui/button";
import { signIn } from "@/lib/auth/actions";
import { useFocusFirstInvalidField } from "@/lib/auth/useFocusFirstInvalidField";

type SignInFormProps = {
  next?: string;
};

export const SignInForm = ({ next }: SignInFormProps): ReactElement => {
  const [state, formAction, isPending] = useActionState(signIn, undefined);
  const formRef = useFocusFirstInvalidField(state);

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      className="flex flex-col gap-4"
    >
      {next ? <input type="hidden" name="next" value={next} /> : null}
      {state?.message ? <AuthAlert message={state.message} /> : null}
      <EmailField
        id="sign-in-email"
        error={state?.errors?.email?.[0]}
        errorToken={state}
        defaultValue={state?.email}
      />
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
          error={state?.errors?.password?.[0]}
          errorToken={state}
          hasLabelLink
        />
      </div>
      <Button type="submit" disabled={isPending} className="mt-2 w-full">
        Sign in
      </Button>
    </form>
  );
};
