import type { ReactElement } from "react";

import { AlertCircleIcon } from "@/components/ui/icons/AlertCircleIcon";

type AuthAlertProps = {
  message: string;
};

export const AuthAlert = ({ message }: AuthAlertProps): ReactElement => {
  return (
    <div
      role="alert"
      className="border-error bg-error/8 text-error flex items-start gap-3 rounded-md border px-4 py-3 text-sm font-semibold"
    >
      <AlertCircleIcon className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
};
