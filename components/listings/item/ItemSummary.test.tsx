import { render, screen } from "@testing-library/react";

import { ItemSummary } from "@/components/listings/item/ItemSummary";

describe("ItemSummary", () => {
  it("shows the brand, the title as heading and the price", () => {
    render(
      <ItemSummary title="Floral Midi Dress" brand="Zara" priceCents={1800} />,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Floral Midi Dress" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Zara")).toBeInTheDocument();
    expect(screen.getByText("£18.00")).toBeInTheDocument();
  });

  it("shows a fallback brand", () => {
    render(
      <ItemSummary title="Floral Midi Dress" brand={null} priceCents={1800} />,
    );

    expect(screen.getByText("Unbranded")).toBeInTheDocument();
  });
});
