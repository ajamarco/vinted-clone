import { useState } from "react";

type DismissibleFieldError = {
  isErrorVisible: boolean;
  dismissError: () => void;
};

// A field error shows until the user starts typing. A new submit (a new
// errorToken) or a different message shows it again.
export const useDismissibleFieldError = (
  error: string | undefined,
  errorToken: object | undefined,
): DismissibleFieldError => {
  const [shownFor, setShownFor] = useState({ error, errorToken });
  const [isDismissed, setIsDismissed] = useState(false);

  if (shownFor.error !== error || shownFor.errorToken !== errorToken) {
    setShownFor({ error, errorToken });
    setIsDismissed(false);
  }

  return {
    isErrorVisible: !isDismissed,
    dismissError: () => setIsDismissed(true),
  };
};
