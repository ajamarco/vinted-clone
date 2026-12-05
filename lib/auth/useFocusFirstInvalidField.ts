import type { RefObject } from "react";
import { useEffect, useRef } from "react";

import type { AuthFormState } from "@/types/auth";

// After a failed submit, moves focus to the first field marked invalid.
export const useFocusFirstInvalidField = (
  state: AuthFormState,
): RefObject<HTMLFormElement | null> => {
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!state?.errors) {
      return;
    }
    formRef.current
      ?.querySelector<HTMLInputElement>('[aria-invalid="true"]')
      ?.focus();
  }, [state]);

  return formRef;
};
