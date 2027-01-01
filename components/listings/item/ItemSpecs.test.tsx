import { render, screen } from "@testing-library/react";

import { ItemSpecs } from "@/components/listings/item/ItemSpecs";

const textsOf = (role: "term" | "definition"): (string | null)[] =>
  screen.getAllByRole(role).map((element) => element.textContent);

describe("ItemSpecs", () => {
  it("shows the brand, size and condition", () => {
    render(<ItemSpecs brand="Zara" size="UK 10" condition="Very good" />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Item details" }),
    ).toBeInTheDocument();
    expect(textsOf("term")).toEqual(["Brand", "Size", "Condition"]);
    expect(textsOf("definition")).toEqual(["Zara", "UK 10", "Very good"]);
  });

  it("shows a fallback brand and no size row without a size", () => {
    render(<ItemSpecs brand={null} size={null} condition="Good" />);

    expect(textsOf("term")).toEqual(["Brand", "Condition"]);
    expect(textsOf("definition")).toEqual(["Unbranded", "Good"]);
  });
});
