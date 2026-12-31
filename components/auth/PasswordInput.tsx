"use client";

import type { ReactElement } from "react";
import { useState } from "react";

import { FieldErrorPopover } from "@/components/auth/FieldErrorPopover";
import { EyeIcon } from "@/components/ui/icons/EyeIcon";
import { EyeOffIcon } from "@/components/ui/icons/EyeOffIcon";
import { Input } from "@/components/ui/input";
import { useDismissibleFieldError } from "@/lib/auth/useDismissibleFieldError";

type PasswordInputProps = {
  id: string;
  name: string;
  autoComplete: "current-password" | "new-password";
  placeholder: string;
  error?: string;
  errorToken?: object;
  hasLabelLink?: boolean;
  "aria-describedby"?: string;
};

export const PasswordInput = ({
  id,
  name,
  autoComplete,
  placeholder,
  error,
  errorToken,
  hasLabelLink,
  "aria-describedby": ariaDescribedBy,
}: PasswordInputProps): ReactElement => {
  const [isVisible, setIsVisible] = useState(false);
  const errorId = `${id}-error`;
  const { isErrorVisible, dismissError } = useDismissibleFieldError(
    error,
    errorToken,
  );
  const describedBy =
    [error ? errorId : undefined, ariaDescribedBy].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className="relative">
      <Input
        id={id}
        name={name}
        type={isVisible ? "text" : "password"}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        onChange={dismissError}
        className="pr-12"
      />
      <button
        type="button"
        onClick={() => setIsVisible((current) => !current)}
        aria-label={isVisible ? "Hide password" : "Show password"}
        aria-pressed={isVisible}
        className="text-text-muted hover:text-text absolute top-0 right-0.5 inline-flex size-11 cursor-pointer items-center justify-center rounded-md"
      >
        {isVisible ? <EyeOffIcon /> : <EyeIcon />}
      </button>
      {error ? (
        <FieldErrorPopover
          id={errorId}
          message={error}
          isVisible={isErrorVisible}
          hasLabelLink={hasLabelLink}
        />
      ) : null}
    </div>
  );
};
