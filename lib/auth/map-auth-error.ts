import type { AuthFormState } from "@/types/auth";

export type AuthErrorLike = {
  code?: string;
  // Present on Supabase errors, but never shown to the visitor.
  message?: string;
};

const GENERIC_MESSAGE = "Something went wrong. Try again.";

// Maps by the stable error code, never by Supabase's message text, and never
// shows Supabase's own message to the visitor.
export const mapAuthError = (
  error: AuthErrorLike,
  email: string,
): NonNullable<AuthFormState> => {
  switch (error.code) {
    case "invalid_credentials":
      return {
        message:
          "That email and password don't match. Check them and try again.",
        email,
      };
    case "user_already_exists":
      return {
        errors: { email: ["An account with this email already exists."] },
        email,
      };
    case "email_address_invalid":
      return {
        errors: { email: ["Enter a valid email address."] },
        email,
      };
    case "weak_password":
      return {
        errors: { password: ["Choose a stronger password."] },
        email,
      };
    case "over_request_rate_limit":
    case "over_email_send_rate_limit":
      return { message: "Too many attempts. Try again later.", email };
    default:
      return { message: GENERIC_MESSAGE, email };
  }
};
