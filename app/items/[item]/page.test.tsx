import { render, screen } from "@testing-library/react";
import { notFound, permanentRedirect } from "next/navigation";

import ItemPage, { generateMetadata } from "@/app/items/[item]/page";
import { getListing } from "@/lib/listings/get-listing";

jest.mock("next/navigation", () => ({
  // The real functions throw, which stops the page from rendering.
  notFound: jest.fn(() => {
    throw new Error("not found");
  }),
  permanentRedirect: jest.fn(() => {
    throw new Error("redirected");
  }),
}));
jest.mock("@/lib/listings/get-listing", () => ({ getListing: jest.fn() }));
jest.mock("@/lib/listings/get-seller-listings", () => ({
  getSellerListings: jest.fn(() =>
    Promise.resolve([
      {
        id: 2,
        publicId: "0a1b2c3d4e5f",
        imageUrl: "/image001.webp",
        brand: "Nike",
        priceCents: 900,
        condition: "Good",
        title: "Running Shorts",
        size: "S",
      },
    ]),
  ),
}));

const getListingMock = jest.mocked(getListing);
const CODE = "9f3a7c21b84e";
const PATH_SEGMENT = `${CODE}-floral-midi-dress`;

const propsFor = (item: string): { params: Promise<{ item: string }> } => ({
  params: Promise.resolve({ item }),
});

describe("ItemPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    getListingMock.mockResolvedValue({
      publicId: CODE,
      title: "Floral Midi Dress",
      brand: "Zara",
      priceCents: 1800,
      badge: null,
      size: "UK 10",
      material: "Linen",
      category: "Women",
      condition: "Good",
      tags: ["floral"],
      sellerId: "seller-1",
      sellerName: "Member 5c78f2",
      description: "Worn twice.",
      photos: [{ url: "/image001.webp", alt: null }],
    });
  });

  it("names the item in its heading and tab title", async () => {
    render(await ItemPage(propsFor(PATH_SEGMENT)));

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Floral Midi Dress",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Floral Midi Dress" }),
    ).toBeInTheDocument();
    // In the summary and in the phones' buy bar.
    expect(screen.getAllByText("£18.00")).toHaveLength(2);
    // Without CSS, both the desktop and the phone buttons are there.
    expect(screen.getAllByRole("button", { name: "Buy now" })).toHaveLength(2);
    expect(
      screen.getByRole("list", { name: "Postage, protection and returns" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Member 5c78f2")).toBeInTheDocument();
    expect(screen.getByText("Worn twice.")).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Breadcrumb" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "More from Member 5c78f2" }),
    ).toBeInTheDocument();
    await expect(generateMetadata(propsFor(PATH_SEGMENT))).resolves.toEqual({
      title: "Floral Midi Dress — Wontid",
    });
    expect(permanentRedirect).not.toHaveBeenCalled();
  });

  it.each([CODE, `${CODE}-old-title`])(
    "redirects %s to the correct address",
    async (segment) => {
      await expect(ItemPage(propsFor(segment))).rejects.toThrow("redirected");
      expect(permanentRedirect).toHaveBeenCalledWith(`/items/${PATH_SEGMENT}`);
    },
  );

  it("shows not found for an unknown item", async () => {
    getListingMock.mockResolvedValue(null);

    await expect(ItemPage(propsFor(PATH_SEGMENT))).rejects.toThrow("not found");
    expect(notFound).toHaveBeenCalled();
  });

  it("rejects an invalid address without reading the database", async () => {
    await expect(ItemPage(propsFor("1"))).rejects.toThrow("not found");
    await expect(generateMetadata(propsFor("1"))).resolves.toEqual({});
    expect(getListingMock).not.toHaveBeenCalled();
  });
});
