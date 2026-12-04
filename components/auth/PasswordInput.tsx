"use client";

import type { ReactElement } from "react";
import { useState } from "react";

import { EyeIcon } from "@/components/ui/icons/EyeIcon";
import { EyeOffIcon } from "@/components/ui/icons/EyeOffIcon";
import { Input } from "@/components/ui/input";

type PasswordInputProps = {
  id: string;
  name: string;
  autoComplete: "current-password" | "new-password";
  placeholder: string;
  "aria-describedby"?: string;
};

export const PasswordInput = ({
  id,
  name,
  autoComplete,
  placeholder,
  "aria-describedby": ariaDescribedBy,
}: PasswordInputProps): ReactElement => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative">
      <Input
        id={id}
        name={name}
        type={isVisible ? "text" : "password"}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-describedby={ariaDescribedBy}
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
    </div>
  );
};
