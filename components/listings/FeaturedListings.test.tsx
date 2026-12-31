import { render, screen } from "@testing-library/react";

import { FeaturedListings } from "@/components/listings/FeaturedListings";
import { getFeaturedListings } from "@/lib/listings/get-featured-listings";
import type { Listing } from "@/types/listing";

jest.mock("@/lib/listings/get-featured-listings", () => ({
  getFeaturedListings: jest.fn(),
}));

const getFeaturedListingsMock = jest.mocked(getFeaturedListings);
const listings: Listing[] = [
  {
    id: 1,
    publicId: "9f3a7c21b84e",
    imageUrl: "/image001.webp",
    brand: "Zara",
    priceCents: 1800,
    condition: "Like new",
    title: "Floral Midi Dress",
    size: "UK 12",
  },
];

const renderFeaturedListings = async (): Promise<void> => {
  render(await FeaturedListings());
};

describe("FeaturedListings", () => {
  beforeEach(() => {
    getFeaturedListingsMock.mockResolvedValue(listings);
  });

  it("is a region labelled by its heading, with a view all link", async () => {
    await renderFeaturedListings();

    expect(
      screen.getByRole("region", { name: "Featured listings" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Featured listings" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View all" })).toHaveAttribute(
      "href",
      "#",
    );
  });

  it("lists the returned listings", async () => {
    await renderFeaturedListings();

    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText("Floral Midi Dress")).toBeInTheDocument();
  });

  it("shows an empty state when no listings can be loaded", async () => {
    getFeaturedListingsMock.mockResolvedValue([]);

    await renderFeaturedListings();

    expect(screen.getByRole("status")).toHaveTextContent(
      "No featured listings are available right now.",
    );
  });
});
