import { render, screen, within } from "@testing-library/react";
import type { ComponentProps } from "react";

import { ItemSummary } from "@/components/listings/item/ItemSummary";

const renderSummary = (
  props: Partial<ComponentProps<typeof ItemSummary>> = {},
): void => {
  render(
    <ItemSummary
      title="Floral Midi Dress"
      brand="Zara"
      priceCents={1800}
      size="UK 10"
      condition="Good"
      tags={["floral", "summer"]}
      badge={null}
      {...props}
    />,
  );
};

const chipLabels = (): (string | null)[] =>
  within(screen.getByRole("list", { name: "About this item" }))
    .getAllByRole("listitem")
    .map((chip) => chip.textContent);

describe("ItemSummary", () => {
  it("shows the brand, the title as heading and the price", () => {
    renderSummary();

    expect(
      screen.getByRole("heading", { level: 1, name: "Floral Midi Dress" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Zara")).toBeInTheDocument();
    expect(screen.getByText("£18.00")).toBeInTheDocument();
    expect(
      screen.getByText("+ postage · Buyer protection included"),
    ).toBeInTheDocument();
  });

  it("shows the badge, for phones", () => {
    renderSummary({ badge: "sale" });

    expect(screen.getByText("Sale")).toBeInTheDocument();
  });

  it("shows chips for the size, condition and tags, in that order", () => {
    renderSummary();

    expect(chipLabels()).toEqual([
      "UK 10",
      "Good condition",
      "floral",
      "summer",
    ]);
  });

  it.each([
    ["New with tags", "New with tags"],
    ["Like new", "Like new condition"],
    ["Very good", "Very good condition"],
    ["Good", "Good condition"],
  ] as const)("labels the condition %s as %s", (condition, label) => {
    renderSummary({ condition, tags: [] });

    expect(chipLabels()).toEqual(["UK 10", label]);
  });
});
