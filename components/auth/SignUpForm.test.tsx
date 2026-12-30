import { fireEvent, render, screen, waitFor } from "@testing-library/react";

import { SignUpForm } from "@/components/auth/SignUpForm";
import { signUp } from "@/lib/auth/actions";

jest.mock("@/lib/auth/actions", () => ({ signUp: jest.fn() }));

const signUpMock = jest.mocked(signUp);

const submitForm = async (): Promise<void> => {
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: "you@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "short" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Create account" }));
  await screen.findByRole("button", { name: "Create account" });
};

describe("SignUpForm", () => {
  beforeEach(() => {
    signUpMock.mockReset();
  });

  it("sends the entered email and password to the sign up action", async () => {
    signUpMock.mockResolvedValue(undefined);
    render(<SignUpForm />);

    await submitForm();

    expect(signUpMock).toHaveBeenCalledTimes(1);
    const formData = signUpMock.mock.calls[0]?.[1];
    expect(formData?.get("email")).toBe("you@example.com");
    expect(formData?.get("password")).toBe("short");
  });

  it("sends next to the sign up action", async () => {
    signUpMock.mockResolvedValue(undefined);
    render(<SignUpForm next="/sell" />);

    await submitForm();

    expect(signUpMock.mock.calls[0]?.[1]?.get("next")).toBe("/sell");
  });

  it("describes the password with the hint before any error", () => {
    render(<SignUpForm />);

    expect(screen.getByLabelText("Password")).toHaveAccessibleDescription(
      "Use at least 8 characters.",
    );
  });

  it("keeps the hint while a password error shows, so the layout does not move", async () => {
    signUpMock.mockResolvedValue({
      errors: { password: ["Choose a stronger password."] },
      email: "you@example.com",
    });
    render(<SignUpForm />);

    await submitForm();

    const password = await screen.findByLabelText("Password");
    await screen.findByText("Choose a stronger password.");

    expect(password).toHaveAttribute("aria-invalid", "true");
    expect(password).toHaveAccessibleDescription(
      "Choose a stronger password. Use at least 8 characters.",
    );
    expect(screen.getByText("Use at least 8 characters.")).toBeInTheDocument();
  });

  it("shows an existing account error on the email field", async () => {
    signUpMock.mockResolvedValue({
      errors: { email: ["An account with this email already exists."] },
      email: "you@example.com",
    });
    render(<SignUpForm />);

    await submitForm();
    await screen.findByText("An account with this email already exists.");

    expect(await screen.findByLabelText("Email")).toHaveAccessibleDescription(
      "An account with this email already exists.",
    );
    expect(screen.getByLabelText("Email")).toHaveValue("you@example.com");
  });

  it("moves focus to the first invalid field after a failed submit", async () => {
    signUpMock.mockResolvedValue({
      errors: {
        email: ["Enter a valid email address."],
        password: ["Use at least 8 characters."],
      },
      email: "you@example.com",
    });
    render(<SignUpForm />);

    await submitForm();

    await waitFor(() => {
      expect(screen.getByLabelText("Email")).toHaveFocus();
    });
  });

  it("focuses the password when only the password is invalid", async () => {
    signUpMock.mockResolvedValue({
      errors: { password: ["Use at least 8 characters."] },
      email: "you@example.com",
    });
    render(<SignUpForm />);

    await submitForm();

    await waitFor(() => {
      expect(screen.getByLabelText("Password")).toHaveFocus();
    });
  });

  it("shows a general failure in the alert", async () => {
    signUpMock.mockResolvedValue({
      message: "Something went wrong. Try again.",
      email: "you@example.com",
    });
    render(<SignUpForm />);

    await submitForm();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Something went wrong. Try again.",
    );
  });

  it("no longer promises a confirmation code", () => {
    render(<SignUpForm />);

    expect(screen.queryByText(/6-digit code/)).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Terms" })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Privacy Policy" }),
    ).toBeInTheDocument();
  });
});
