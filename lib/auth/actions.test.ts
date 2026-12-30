/** @jest-environment node */
import { redirect } from "next/navigation";

import { signIn, signOut, signUp } from "./actions";

const signUpMock = jest.fn();
const signInWithPasswordMock = jest.fn();
const signOutMock = jest.fn();
const createClientMock = jest.fn();

jest.mock("next/navigation", () => ({ redirect: jest.fn() }));
jest.mock("@/lib/supabase/server", () => ({
  createClient: (): unknown => createClientMock(),
}));

const buildFormData = (
  email: string,
  password: string,
  next?: string,
): FormData => {
  const formData = new FormData();
  formData.set("email", email);
  formData.set("password", password);
  if (next !== undefined) {
    formData.set("next", next);
  }
  return formData;
};

describe("auth actions", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    createClientMock.mockResolvedValue({
      auth: {
        signUp: signUpMock,
        signInWithPassword: signInWithPasswordMock,
        signOut: signOutMock,
      },
    });
    signUpMock.mockResolvedValue({
      data: { session: { access_token: "token" } },
      error: null,
    });
    signInWithPasswordMock.mockResolvedValue({ data: {}, error: null });
    signOutMock.mockResolvedValue({ error: null });
  });

  describe("signUp", () => {
    it("creates the account and sends the user to the home page", async () => {
      await signUp(
        undefined,
        buildFormData(" you@example.com ", "long-enough"),
      );

      expect(signUpMock).toHaveBeenCalledWith({
        email: "you@example.com",
        password: "long-enough",
      });
      expect(redirect).toHaveBeenCalledWith("/");
    });

    it("returns field errors without calling Supabase when input is invalid", async () => {
      const state = await signUp(undefined, buildFormData("nope", "short"));

      expect(state).toEqual({
        email: "nope",
        errors: {
          email: ["Enter a valid email address."],
          password: ["Use at least 8 characters."],
        },
      });
      expect(createClientMock).not.toHaveBeenCalled();
      expect(redirect).not.toHaveBeenCalled();
    });

    it("shows an existing account on the email field", async () => {
      signUpMock.mockResolvedValue({
        data: {},
        error: {
          code: "user_already_exists",
          message: "User already registered",
        },
      });

      const state = await signUp(
        undefined,
        buildFormData("you@example.com", "long-enough"),
      );

      expect(state).toEqual({
        email: "you@example.com",
        errors: { email: ["An account with this email already exists."] },
      });
      expect(redirect).not.toHaveBeenCalled();
    });

    it("shows a weak password on the password field", async () => {
      signUpMock.mockResolvedValue({
        data: {},
        error: { code: "weak_password", message: "too weak" },
      });

      const state = await signUp(
        undefined,
        buildFormData("you@example.com", "long-enough"),
      );

      expect(state?.errors?.password).toEqual(["Choose a stronger password."]);
    });

    it("does not claim success when Supabase returns no session", async () => {
      signUpMock.mockResolvedValue({ data: { session: null }, error: null });

      const state = await signUp(
        undefined,
        buildFormData("you@example.com", "long-enough", "/sell"),
      );

      expect(state).toEqual({
        email: "you@example.com",
        message:
          "Your account was created, but you are not signed in yet. Try signing in.",
      });
      expect(redirect).not.toHaveBeenCalled();
    });

    it("returns a generic message when the request throws", async () => {
      signUpMock.mockRejectedValue(new Error("network down"));

      const state = await signUp(
        undefined,
        buildFormData("you@example.com", "long-enough"),
      );

      expect(state).toEqual({
        email: "you@example.com",
        message: "Something went wrong. Try again.",
      });
      expect(redirect).not.toHaveBeenCalled();
    });

    it("never returns the password", async () => {
      signUpMock.mockResolvedValue({
        data: {},
        error: { code: "weak_password" },
      });

      const state = await signUp(
        undefined,
        buildFormData("you@example.com", "secret-pass-123"),
      );

      expect(JSON.stringify(state)).not.toContain("secret-pass-123");
    });
  });

  describe("signIn", () => {
    it("signs the user in and sends them to the home page", async () => {
      await signIn(undefined, buildFormData("you@example.com", "long-enough"));

      expect(signInWithPasswordMock).toHaveBeenCalledWith({
        email: "you@example.com",
        password: "long-enough",
      });
      expect(redirect).toHaveBeenCalledWith("/");
    });

    it("lets a short password through to Supabase", async () => {
      await signIn(undefined, buildFormData("you@example.com", "short"));

      expect(signInWithPasswordMock).toHaveBeenCalled();
    });

    it("returns field errors for an empty form without calling Supabase", async () => {
      const state = await signIn(undefined, buildFormData("", ""));

      expect(state?.errors).toEqual({
        email: ["Enter your email address."],
        password: ["Enter your password."],
      });
      expect(createClientMock).not.toHaveBeenCalled();
    });

    it("gives one generic message for wrong credentials and keeps the email", async () => {
      signInWithPasswordMock.mockResolvedValue({
        data: {},
        error: {
          code: "invalid_credentials",
          message: "Invalid login credentials",
        },
      });

      const state = await signIn(
        undefined,
        buildFormData("you@example.com", "wrong-password"),
      );

      expect(state).toEqual({
        email: "you@example.com",
        message:
          "That email and password don't match. Check them and try again.",
      });
      expect(redirect).not.toHaveBeenCalled();
    });

    it("asks the user to wait when rate limited", async () => {
      signInWithPasswordMock.mockResolvedValue({
        data: {},
        error: { code: "over_request_rate_limit" },
      });

      const state = await signIn(
        undefined,
        buildFormData("you@example.com", "long-enough"),
      );

      expect(state?.message).toBe("Too many attempts. Try again later.");
    });

    it("returns a generic message when creating the client throws", async () => {
      createClientMock.mockRejectedValue(
        new Error("Missing environment variable NEXT_PUBLIC_SUPABASE_URL"),
      );

      const state = await signIn(
        undefined,
        buildFormData("you@example.com", "long-enough"),
      );

      expect(state?.message).toBe("Something went wrong. Try again.");
      expect(JSON.stringify(state)).not.toContain("NEXT_PUBLIC");
    });
  });

  describe.each([
    ["signIn", signIn],
    ["signUp", signUp],
  ])("%s destination", (_name, action) => {
    it.each([
      ["/sell", "/sell"],
      ["https://example.com", "/"],
      ["//example.com", "/"],
    ])("with next %s redirects to %s", async (next, destination) => {
      await action(
        undefined,
        buildFormData("you@example.com", "long-enough", next),
      );

      expect(redirect).toHaveBeenCalledWith(destination);
    });
  });

  describe("signOut", () => {
    it("signs the user out and sends them to the home page", async () => {
      await signOut();

      expect(signOutMock).toHaveBeenCalled();
      expect(redirect).toHaveBeenCalledWith("/");
    });

    it("still sends the user home when signing out fails", async () => {
      signOutMock.mockRejectedValue(new Error("network down"));

      await signOut();

      expect(redirect).toHaveBeenCalledWith("/");
    });
  });
});
