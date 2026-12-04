import { render, screen } from "@testing-library/react";

import { Header } from "@/components/layout/Header";

// Navbar is an async Server Component, which jsdom cannot render inside another
// component. It has its own tests, so a stand-in is used here.
jest.mock("@/components/layout/Navbar", () => ({
  Navbar: () => <nav aria-label="Main" />,
}));

describe("Header", () => {
  it("contains the main and category navigation", () => {
    render(<Header />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Main" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Categories" }),
    ).toBeInTheDocument();
  });
});
