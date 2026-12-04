import type { ReactElement } from "react";

type FieldErrorProps = {
  id: string;
  message: string;
};

export const FieldError = ({ id, message }: FieldErrorProps): ReactElement => {
  return (
    <p id={id} className="text-error text-sm">
      {message}
    </p>
  );
};
