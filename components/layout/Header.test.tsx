import { render, screen } from "@testing-library/react";

import { Header } from "@/components/layout/Header";
import { getCategories } from "@/lib/categories/get-categories";

// Navbar is an async Server Component, which jsdom cannot render inside another
// component. It has its own tests, so a stand-in is used here.
jest.mock("@/components/layout/Navbar", () => ({
  Navbar: () => <nav aria-label="Main" />,
}));
jest.mock("@/lib/categories/get-categories", () => ({
  getCategories: jest.fn(),
}));

const getCategoriesMock = jest.mocked(getCategories);

// Header is an async Server Component, so it is awaited before it is rendered.
const renderHeader = async (): Promise<void> => {
  render(await Header());
};

describe("Header", () => {
  it("contains the main and category navigation", async () => {
    getCategoriesMock.mockResolvedValue([
      { id: 1, name: "Women", slug: "women" },
    ]);

    await renderHeader();

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Main" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Women" })).toBeInTheDocument();
  });

  it("still renders when the categories could not be loaded", async () => {
    getCategoriesMock.mockResolvedValue([]);

    await renderHeader();

    expect(
      screen.getByRole("navigation", { name: "Main" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("navigation", { name: "Categories" }),
    ).not.toBeInTheDocument();
  });
});
