import { validateCredentials } from "./validate-credentials";

describe("validateCredentials", () => {
  describe("for sign up", () => {
    it("accepts a valid email and password and trims the email", () => {
      expect(
        validateCredentials(
          { email: "  you@example.com ", password: "long-enough" },
          "sign-up",
        ),
      ).toEqual({
        ok: true,
        email: "you@example.com",
        password: "long-enough",
      });
    });

    it("keeps the password exactly as typed", () => {
      const result = validateCredentials(
        { email: "you@example.com", password: "  spaced out  " },
        "sign-up",
      );

      expect(result).toEqual({
        ok: true,
        email: "you@example.com",
        password: "  spaced out  ",
      });
    });

    it("rejects a password shorter than 8 characters", () => {
      expect(
        validateCredentials(
          { email: "you@example.com", password: "short" },
          "sign-up",
        ),
      ).toEqual({
        ok: false,
        email: "you@example.com",
        errors: { password: ["Use at least 8 characters."] },
      });
    });

    it("accepts a password of exactly 8 characters", () => {
      expect(
        validateCredentials(
          { email: "you@example.com", password: "12345678" },
          "sign-up",
        ).ok,
      ).toBe(true);
    });

    it("reports both fields when both are wrong", () => {
      expect(
        validateCredentials({ email: "nope", password: "short" }, "sign-up"),
      ).toEqual({
        ok: false,
        email: "nope",
        errors: {
          email: ["Enter a valid email address."],
          password: ["Use at least 8 characters."],
        },
      });
    });
  });

  describe("for sign in", () => {
    it("accepts a short password, so older passwords still work", () => {
      expect(
        validateCredentials(
          { email: "you@example.com", password: "short" },
          "sign-in",
        ),
      ).toEqual({ ok: true, email: "you@example.com", password: "short" });
    });

    it("rejects an empty password", () => {
      expect(
        validateCredentials(
          { email: "you@example.com", password: "" },
          "sign-in",
        ),
      ).toEqual({
        ok: false,
        email: "you@example.com",
        errors: { password: ["Enter your password."] },
      });
    });
  });

  describe("email", () => {
    it.each([
      "",
      "   ",
      "you",
      "you@",
      "@example.com",
      "you@example",
      "a b@c.d",
    ])("rejects %j", (email) => {
      const result = validateCredentials(
        { email, password: "long-enough" },
        "sign-in",
      );

      expect(result.ok).toBe(false);
    });

    it("asks for an email when the field is empty", () => {
      expect(
        validateCredentials({ email: "", password: "long-enough" }, "sign-in"),
      ).toEqual({
        ok: false,
        email: "",
        errors: { email: ["Enter your email address."] },
      });
    });
  });

  it("treats missing or non-text values as empty", () => {
    const file = new File(["x"], "x.txt");

    expect(
      validateCredentials({ email: null, password: file }, "sign-in"),
    ).toEqual({
      ok: false,
      email: "",
      errors: {
        email: ["Enter your email address."],
        password: ["Enter your password."],
      },
    });
  });
});
