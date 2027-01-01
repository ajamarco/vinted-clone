import { render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";

import { ItemSpecs } from "@/components/listings/item/ItemSpecs";

const renderSpecs = (
  props: Partial<ComponentProps<typeof ItemSpecs>> = {},
): void => {
  render(
    <ItemSpecs
      category="Women"
      brand="Zara"
      size="UK 10"
      condition="Very good"
      material="Linen"
      {...props}
    />,
  );
};

const textsOf = (role: "term" | "definition"): (string | null)[] =>
  screen.getAllByRole(role).map((element) => element.textContent);

describe("ItemSpecs", () => {
  it("shows the rows in order", () => {
    renderSpecs();

    expect(
      screen.getByRole("heading", { level: 2, name: "Item details" }),
    ).toBeInTheDocument();
    expect(textsOf("term")).toEqual([
      "Category",
      "Brand",
      "Size",
      "Condition",
      "Material",
    ]);
    expect(textsOf("definition")).toEqual([
      "Women",
      "Zara",
      "UK 10",
      "Very good",
      "Linen",
    ]);
  });

  it("has no material row without a material", () => {
    renderSpecs({ material: null });

    expect(textsOf("term")).toEqual(["Category", "Brand", "Size", "Condition"]);
  });
});
