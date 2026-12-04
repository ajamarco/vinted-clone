import type { ReactElement } from "react";

import { Input } from "@/components/ui/input";

type EmailFieldProps = {
  id: string;
};

export const EmailField = ({ id }: EmailFieldProps): ReactElement => {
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
      />
    </div>
  );
};
