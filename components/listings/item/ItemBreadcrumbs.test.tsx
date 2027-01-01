import { render, screen, within } from "@testing-library/react";

import { ItemBreadcrumbs } from "@/components/listings/item/ItemBreadcrumbs";

describe("ItemBreadcrumbs", () => {
  beforeEach(() => {
    render(<ItemBreadcrumbs title="Floral Midi Dress" />);
  });

  it("shows the four parts in order", () => {
    const trail = screen.getByRole("navigation", { name: "Breadcrumb" });

    expect(
      within(trail)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["Home/", "Category/", "Subcategory/", "Floral Midi Dress"]);
  });

  it("links to the home page", () => {
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("marks the title as the current page, without a link", () => {
    expect(screen.getByText("Floral Midi Dress")).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(
      screen.queryByRole("link", { name: "Floral Midi Dress" }),
    ).not.toBeInTheDocument();
  });
});
