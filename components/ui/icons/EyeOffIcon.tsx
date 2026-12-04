import type { ReactElement } from "react";

type EyeOffIconProps = {
  className?: string;
};

export const EyeOffIcon = ({ className }: EyeOffIconProps): ReactElement => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 3l18 18M10.6 6.2A9.8 9.8 0 0112 6c5 0 8.5 4 9.5 6a12 12 0 01-2.6 3.3M6.6 7.6A12 12 0 002.5 12c1 2 4.5 6 9.5 6 1.5 0 2.8-.3 4-.9" />
      <path d="M9.9 10a3 3 0 004.1 4.1" />
    </svg>
  );
};
