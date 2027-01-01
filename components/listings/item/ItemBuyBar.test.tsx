import { render, screen } from "@testing-library/react";

import { ItemBuyBar } from "@/components/listings/item/ItemBuyBar";

describe("ItemBuyBar", () => {
  it("shows the price, postage and the two buttons", () => {
    render(<ItemBuyBar priceCents={1800} />);

    expect(screen.getByText("£18.00")).toBeInTheDocument();
    expect(screen.getByText("+ postage")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Make an offer" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Buy now" })).toBeInTheDocument();
  });
});
