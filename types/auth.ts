export type AuthFieldErrors = {
  email?: string[];
  password?: string[];
};

// The result of submitting the sign-in or sign-up form. It never holds the password.
export type AuthFormState =
  | {
      errors?: AuthFieldErrors;
      message?: string;
      email?: string;
    }
  | undefined;
