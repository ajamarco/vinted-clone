import { render, screen } from "@testing-library/react";

import SignInPage from "@/app/sign-in/page";

jest.mock("@/lib/auth/actions", () => ({ signIn: jest.fn() }));

describe("SignInPage", () => {
  it("shows the welcome heading and the sign in card", () => {
    render(<SignInPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Good to see you again." }),
    ).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Sign in" })).toBeInTheDocument();
  });

  it("has labelled email and password fields", () => {
    render(<SignInPage />);

    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "type",
      "password",
    );
    expect(
      screen.getByRole("button", { name: "Show password" }),
    ).toBeInTheDocument();
  });

  it("has a forgot password link and a sign in button", () => {
    render(<SignInPage />);

    expect(
      screen.getByRole("link", { name: "Forgot password?" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeInTheDocument();
  });

  it("links to the sign up page", () => {
    render(<SignInPage />);

    expect(
      screen.getByRole("link", { name: "Create an account" }),
    ).toHaveAttribute("href", "/sign-up");
  });
});
