import { render, screen } from "@testing-library/react";

import { ItemBackLink } from "@/components/listings/item/ItemBackLink";

describe("ItemBackLink", () => {
  it("is a placeholder link back to the subcategory", () => {
    render(<ItemBackLink />);

    expect(screen.getByRole("link", { name: "Subcategory" })).toHaveAttribute(
      "href",
      "#",
    );
  });
});
