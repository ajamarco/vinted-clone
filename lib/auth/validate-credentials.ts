import type { AuthFieldErrors } from "@/types/auth";

export type CredentialsMode = "sign-in" | "sign-up";

export type RawCredentials = {
  email: FormDataEntryValue | null;
  password: FormDataEntryValue | null;
};

export type CredentialsResult =
  | { ok: true; email: string; password: string }
  | { ok: false; email: string; errors: AuthFieldErrors };

const MIN_PASSWORD_LENGTH = 8;

// Deliberately loose: one "@", something on both sides, and a dot in the domain.
// Supabase is the final judge of whether an address is valid.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const readText = (value: FormDataEntryValue | null): string =>
  typeof value === "string" ? value : "";

const validateEmail = (email: string): string[] | undefined => {
  if (email === "") {
    return ["Enter your email address."];
  }
  if (!EMAIL_PATTERN.test(email)) {
    return ["Enter a valid email address."];
  }
  return undefined;
};

const validatePassword = (
  password: string,
  mode: CredentialsMode,
): string[] | undefined => {
  if (password === "") {
    return ["Enter your password."];
  }
  // Sign in does not check the length, so people with older passwords can still get in.
  if (mode === "sign-up" && password.length < MIN_PASSWORD_LENGTH) {
    return [`Use at least ${MIN_PASSWORD_LENGTH} characters.`];
  }
  return undefined;
};

export const validateCredentials = (
  raw: RawCredentials,
  mode: CredentialsMode,
): CredentialsResult => {
  const email = readText(raw.email).trim();
  // The password is never trimmed or changed.
  const password = readText(raw.password);

  const errors: AuthFieldErrors = {};
  const emailErrors = validateEmail(email);
  const passwordErrors = validatePassword(password, mode);

  if (emailErrors) {
    errors.email = emailErrors;
  }
  if (passwordErrors) {
    errors.password = passwordErrors;
  }

  if (emailErrors || passwordErrors) {
    return { ok: false, email, errors };
  }

  return { ok: true, email, password };
};
