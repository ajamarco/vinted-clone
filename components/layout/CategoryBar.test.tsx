import { render, screen, within } from "@testing-library/react";

import { CategoryBar } from "@/components/layout/CategoryBar";
import type { Category } from "@/types/category";

const categories: Category[] = [
  { id: 1, name: "Women", slug: "women" },
  { id: 2, name: "Men", slug: "men" },
  { id: 8, name: "Hobbies & collectables", slug: "hobbies-and-collectables" },
];

describe("CategoryBar", () => {
  it("lists the given categories as links, in order", () => {
    render(<CategoryBar categories={categories} />);

    const navigation = screen.getByRole("navigation", { name: "Categories" });
    const links = within(navigation).getAllByRole("link");

    expect(links.map((link) => link.textContent)).toEqual([
      "Women",
      "Men",
      "Hobbies & collectables",
    ]);
    expect(
      within(navigation).getByRole("link", { name: "Hobbies & collectables" }),
    ).toHaveAttribute("href", "#");
  });

  it("renders nothing when there are no categories", () => {
    render(<CategoryBar categories={[]} />);

    expect(
      screen.queryByRole("navigation", { name: "Categories" }),
    ).not.toBeInTheDocument();
  });
});
