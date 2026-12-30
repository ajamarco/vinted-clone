import { render, screen, within } from "@testing-library/react";

import { Navbar } from "@/components/layout/Navbar";
import { isSignedIn } from "@/lib/auth/is-signed-in";

jest.mock("@/lib/auth/is-signed-in", () => ({ isSignedIn: jest.fn() }));
jest.mock("@/lib/auth/actions", () => ({ signOut: jest.fn() }));

const isSignedInMock = jest.mocked(isSignedIn);

// Navbar is an async Server Component, so it is awaited before it is rendered.
const renderNavbar = async (signedIn: boolean): Promise<void> => {
  isSignedInMock.mockResolvedValue(signedIn);
  render(await Navbar());
};

describe("Navbar", () => {
  it("links the logo to the home page", async () => {
    await renderNavbar(false);

    expect(screen.getByRole("link", { name: "Wontid home" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  describe("when signed out", () => {
    it("provides browse, sign in and sell links", async () => {
      await renderNavbar(false);

      const navigation = screen.getByRole("navigation", { name: "Main" });

      expect(
        within(navigation).getByRole("link", { name: "Browse" }),
      ).not.toHaveAttribute("aria-current");
      expect(
        within(navigation).getByRole("link", { name: "Sign in" }),
      ).toHaveAttribute("href", "/sign-in");
      expect(
        within(navigation).getByRole("link", { name: "Sell" }),
      ).toHaveAttribute("href", "/sell");
    });

    it("does not offer to sign out", async () => {
      await renderNavbar(false);

      expect(
        screen.queryByRole("button", { name: "Sign out" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("when signed in", () => {
    it("shows sign out instead of sign in", async () => {
      await renderNavbar(true);

      const navigation = screen.getByRole("navigation", { name: "Main" });

      expect(
        within(navigation).getByRole("button", { name: "Sign out" }),
      ).toBeInTheDocument();
      expect(
        within(navigation).queryByRole("link", { name: "Sign in" }),
      ).not.toBeInTheDocument();
    });

    it("keeps the browse and sell links", async () => {
      await renderNavbar(true);

      const navigation = screen.getByRole("navigation", { name: "Main" });

      expect(
        within(navigation).getByRole("link", { name: "Browse" }),
      ).toBeInTheDocument();
      expect(
        within(navigation).getByRole("link", { name: "Sell" }),
      ).toHaveAttribute("href", "/sell");
    });
  });

  it("includes a labelled search field", async () => {
    await renderNavbar(false);

    expect(
      screen.getByRole("searchbox", { name: "Search listings" }),
    ).toBeInTheDocument();
  });
});
