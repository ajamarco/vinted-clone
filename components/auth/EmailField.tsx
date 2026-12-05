"use client";

import type { ReactElement } from "react";

import { FieldErrorPopover } from "@/components/auth/FieldErrorPopover";
import { Input } from "@/components/ui/input";
import { useDismissibleFieldError } from "@/lib/auth/useDismissibleFieldError";

type EmailFieldProps = {
  id: string;
  error?: string;
  errorToken?: object;
  defaultValue?: string;
};

export const EmailField = ({
  id,
  error,
  errorToken,
  defaultValue,
}: EmailFieldProps): ReactElement => {
  const errorId = `${id}-error`;
  const { isErrorVisible, dismissError } = useDismissibleFieldError(
    error,
    errorToken,
  );

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        Email
      </label>
      <div className="relative">
        <Input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          defaultValue={defaultValue}
          onChange={dismissError}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
        />
        {error ? (
          <FieldErrorPopover
            id={errorId}
            message={error}
            isVisible={isErrorVisible}
          />
        ) : null}
      </div>
    </div>
  );
};
