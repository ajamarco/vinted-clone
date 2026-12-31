import { render, screen } from "@testing-library/react";

import { ProductGrid } from "@/components/listings/ProductGrid";
import type { Listing } from "@/types/listing";

const listings: Listing[] = [
  {
    id: 1,
    publicId: "000000000001",
    imageUrl: "/image001.webp",
    brand: "Zara",
    priceCents: 1800,
    condition: "Like new",
    title: "Floral Midi Dress",
    size: "UK 12",
  },
  {
    id: 2,
    publicId: "000000000002",
    imageUrl: "/image001.webp",
    brand: "Topshop",
    priceCents: 500,
    condition: "New with tags",
    title: "Ribbed Crop Top",
    size: "UK 8",
    badge: "new",
  },
  {
    id: 3,
    publicId: "000000000003",
    imageUrl: "/image001.webp",
    brand: "Nike",
    priceCents: 3500,
    condition: "Like new",
    title: "Tech Fleece Hoodie",
    size: "UK L",
    badge: "sale",
  },
];

describe("ProductGrid", () => {
  it("renders only the supplied listings", () => {
    render(<ProductGrid listings={listings} />);

    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("Floral Midi Dress")).toBeInTheDocument();
    expect(screen.getByText("Tech Fleece Hoodie")).toBeInTheDocument();
    expect(screen.queryByText("TPE Yoga Mat")).not.toBeInTheDocument();
  });

  it("marks new-with-tags listings as New and has some Sale listings", () => {
    render(<ProductGrid listings={listings} />);

    expect(screen.getAllByText("New")).toHaveLength(1);
    expect(screen.getAllByText("Sale")).toHaveLength(1);
  });

  it("gives every listing a brand", () => {
    render(<ProductGrid listings={listings} />);

    expect(screen.getByText("Zara")).toBeInTheDocument();
    expect(screen.getByText("Topshop")).toBeInTheDocument();
    expect(screen.getByText("Nike")).toBeInTheDocument();
  });

  it("links each card to its item page", () => {
    render(<ProductGrid listings={listings} />);

    expect(
      screen.getByRole("link", { name: /Floral Midi Dress/ }),
    ).toHaveAttribute("href", "/items/000000000001-floral-midi-dress");
  });

  it("shows an empty state without rendering list items", () => {
    render(<ProductGrid listings={[]} />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "No featured listings are available right now.",
    );
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
  });
});
