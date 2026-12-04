import { mapAuthError } from "./map-auth-error";

describe("mapAuthError", () => {
  it("gives one generic message for wrong credentials on sign in", () => {
    expect(
      mapAuthError({ code: "invalid_credentials" }, "you@example.com"),
    ).toEqual({
      message: "That email and password don't match. Check them and try again.",
      email: "you@example.com",
    });
  });

  it("puts an existing account on the email field", () => {
    expect(
      mapAuthError({ code: "user_already_exists" }, "you@example.com"),
    ).toEqual({
      errors: { email: ["An account with this email already exists."] },
      email: "you@example.com",
    });
  });

  it("puts an address Supabase rejects on the email field", () => {
    expect(
      mapAuthError({ code: "email_address_invalid" }, "you@example.com"),
    ).toEqual({
      errors: { email: ["Enter a valid email address."] },
      email: "you@example.com",
    });
  });

  it("puts a weak password on the password field", () => {
    expect(mapAuthError({ code: "weak_password" }, "you@example.com")).toEqual({
      errors: { password: ["Choose a stronger password."] },
      email: "you@example.com",
    });
  });

  it.each(["over_request_rate_limit", "over_email_send_rate_limit"])(
    "asks the user to wait on %s",
    (code) => {
      expect(mapAuthError({ code }, "you@example.com")).toEqual({
        message: "Too many attempts. Try again later.",
        email: "you@example.com",
      });
    },
  );

  it("never shows Supabase's own message for an unknown error", () => {
    expect(
      mapAuthError(
        { code: "something_new", message: "internal detail" },
        "you@example.com",
      ),
    ).toEqual({
      message: "Something went wrong. Try again.",
      email: "you@example.com",
    });
  });

  it("handles an error with no code", () => {
    expect(mapAuthError({}, "you@example.com")).toEqual({
      message: "Something went wrong. Try again.",
      email: "you@example.com",
    });
  });
});
