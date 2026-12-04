import { render, screen, within } from "@testing-library/react";

import { Navbar } from "@/components/layout/Navbar";

describe("Navbar", () => {
  it("links the logo to the home page", () => {
    render(<Navbar />);

    expect(screen.getByRole("link", { name: "Wontid home" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("provides browse, sign in and sell links", () => {
    render(<Navbar />);

    const navigation = screen.getByRole("navigation", { name: "Main" });

    expect(
      within(navigation).getByRole("link", { name: "Browse" }),
    ).not.toHaveAttribute("aria-current");
    expect(
      within(navigation).getByRole("link", { name: "Sign in" }),
    ).toHaveAttribute("href", "/sign-in");
    expect(
      within(navigation).getByRole("link", { name: "Sell" }),
    ).toBeInTheDocument();
  });

  it("includes a labelled search field", () => {
    render(<Navbar />);

    expect(
      screen.getByRole("searchbox", { name: "Search listings" }),
    ).toBeInTheDocument();
  });
});
