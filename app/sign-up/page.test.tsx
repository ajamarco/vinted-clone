import { render, screen } from "@testing-library/react";

import SignUpPage from "@/app/sign-up/page";

jest.mock("@/lib/auth/actions", () => ({ signUp: jest.fn() }));

describe("SignUpPage", () => {
  it("shows the heading and the create account card", () => {
    render(<SignUpPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Start your second-hand wardrobe.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Create your account" }),
    ).toBeInTheDocument();
  });

  it("has labelled email and password fields with the length hint", () => {
    render(<SignUpPage />);

    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Password")).toHaveAccessibleDescription(
      "Use at least 8 characters.",
    );
  });

  it("has a create account button and terms links", () => {
    render(<SignUpPage />);

    expect(screen.queryByText(/6-digit code/)).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Create account" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Terms" })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Privacy Policy" }),
    ).toBeInTheDocument();
  });

  it("links to the sign in page", () => {
    render(<SignUpPage />);

    expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute(
      "href",
      "/sign-in",
    );
  });
});
