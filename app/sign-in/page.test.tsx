import { render, screen } from "@testing-library/react";

import SignInPage from "@/app/sign-in/page";

jest.mock("@/lib/auth/actions", () => ({ signIn: jest.fn() }));

const renderPage = async (next?: string): Promise<void> => {
  render(await SignInPage({ searchParams: Promise.resolve({ next }) }));
};

describe("SignInPage", () => {
  it("shows the welcome heading and the sign in card", async () => {
    await renderPage();

    expect(
      screen.getByRole("heading", { level: 1, name: "Good to see you again." }),
    ).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Sign in" })).toBeInTheDocument();
  });

  it("has labelled email and password fields", async () => {
    await renderPage();

    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "type",
      "password",
    );
    expect(
      screen.getByRole("button", { name: "Show password" }),
    ).toBeInTheDocument();
  });

  it("has a forgot password link and a sign in button", async () => {
    await renderPage();

    expect(
      screen.getByRole("link", { name: "Forgot password?" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeInTheDocument();
  });

  it("links to the sign up page", async () => {
    await renderPage();

    expect(
      screen.getByRole("link", { name: "Create an account" }),
    ).toHaveAttribute("href", "/sign-up");
  });

  it("keeps an allowed next on the switch link", async () => {
    await renderPage("/sell");

    expect(
      screen.getByRole("link", { name: "Create an account" }),
    ).toHaveAttribute("href", "/sign-up?next=/sell");
  });

  it("drops a next that is not allowed", async () => {
    await renderPage("https://example.com");

    expect(
      screen.getByRole("link", { name: "Create an account" }),
    ).toHaveAttribute("href", "/sign-up");
    expect(document.querySelector("input[name=next]")).toBeNull();
  });
});
