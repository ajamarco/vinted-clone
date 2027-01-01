import { render, screen } from "@testing-library/react";

import { ItemDescription } from "@/components/listings/item/ItemDescription";

describe("ItemDescription", () => {
  it("shows the heading and the description", () => {
    render(<ItemDescription description="Worn twice." />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Description" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Worn twice.")).toBeInTheDocument();
  });

  it("says when there is no description", () => {
    render(<ItemDescription description="  " />);

    expect(screen.getByText("No description")).toBeInTheDocument();
  });
});
