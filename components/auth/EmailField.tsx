import type { ReactElement } from "react";

import { FieldError } from "@/components/auth/FieldError";
import { Input } from "@/components/ui/input";

type EmailFieldProps = {
  id: string;
  error?: string;
  defaultValue?: string;
};

export const EmailField = ({
  id,
  error,
  defaultValue,
}: EmailFieldProps): ReactElement => {
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        Email
      </label>
      <Input
        id={id}
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error ? <FieldError id={errorId} message={error} /> : null}
    </div>
  );
};
