import { render, screen } from "@testing-library/react";

import { SellerPanel } from "@/components/listings/item/SellerPanel";

describe("SellerPanel", () => {
  it("shows the seller, that there are no reviews and a profile link", () => {
    render(<SellerPanel name="Member 5c78f2" />);

    expect(screen.getByText("Member 5c78f2")).toBeInTheDocument();
    expect(screen.getByText("No reviews yet")).toBeInTheDocument();
    // Without CSS, both the phone and the desktop wording are in the link.
    expect(screen.getByRole("link")).toContainElement(
      screen.getByText("Profile"),
    );
    expect(screen.getByRole("link")).toContainElement(
      screen.getByText("View profile"),
    );
  });
});
