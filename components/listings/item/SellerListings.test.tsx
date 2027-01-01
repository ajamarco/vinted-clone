import { render, screen } from "@testing-library/react";

import { SellerListings } from "@/components/listings/item/SellerListings";
import type { Listing } from "@/types/listing";

const LISTING: Listing = {
  id: 12,
  publicId: "0a1b2c3d4e5f",
  imageUrl: "/image001.webp",
  brand: "Zara",
  priceCents: 1800,
  condition: "Like new",
  title: "Floral Midi Dress",
  size: "UK 12",
};

describe("SellerListings", () => {
  it("shows the seller's other listings and a link to all of them", () => {
    render(<SellerListings sellerName="Member 5c78f2" listings={[LISTING]} />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "More from Member 5c78f2",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Floral Midi Dress/ }),
    ).toHaveAttribute("href", "/items/0a1b2c3d4e5f-floral-midi-dress");
    expect(screen.getByRole("link", { name: "View all" })).toHaveAttribute(
      "href",
      "#",
    );
  });

  it("shows nothing when there are no other listings", () => {
    const { container } = render(
      <SellerListings sellerName="Member 5c78f2" listings={[]} />,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
