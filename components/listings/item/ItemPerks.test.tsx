import { render, screen } from "@testing-library/react";

import { ItemPerks } from "@/components/listings/item/ItemPerks";

describe("ItemPerks", () => {
  it("shows the three points about postage, protection and returns", () => {
    render(<ItemPerks />);

    expect(
      screen.getAllByRole("listitem").map((item) => item.textContent),
    ).toEqual([
      "Tracked postage, priced at checkout",
      "Buyer protection on every order",
      "Returns accepted within 14 days if not as described",
    ]);
  });
});
