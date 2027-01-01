/** @jest-environment node */
import { getListing } from "@/lib/listings/get-listing";

const maybeSingleMock = jest.fn();
const queryBuilder = {
  eq: jest.fn(),
  order: jest.fn(),
  maybeSingle: maybeSingleMock,
};
const getPublicUrlMock = jest.fn((path: string) => ({
  data: { publicUrl: `https://example.test/${path}` },
}));
const selectMock = jest.fn(() => queryBuilder);
const fromMock = jest.fn(() => ({ select: selectMock }));

jest.mock("@/lib/supabase/server", () => ({
  createClient: (): unknown =>
    Promise.resolve({
      from: fromMock,
      storage: { from: () => ({ getPublicUrl: getPublicUrlMock }) },
    }),
}));

const CODE = "9f3a7c21b84e";
const ROW = {
  public_id: CODE,
  seller_id: "seller-1",
  title: "Floral Midi Dress",
  brand: "Zara",
  price_cents: 1800,
  badge: "sale",
  size: "UK 10",
  material: "Linen",
  categories: { name: "Women" },
  condition: "Very good",
  tags: ["floral", "summer"],
  description: "Worn twice.",
  profiles: { status: "active", display_name: "Member 5c78f2" },
  listing_images: [
    { storage_path: "seed/image001.webp", alt_text: "Dress" },
    { storage_path: "seller/code/img01.webp", alt_text: null },
  ],
};

describe("getListing", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    queryBuilder.eq.mockReturnValue(queryBuilder);
    queryBuilder.order.mockReturnValue(queryBuilder);
  });

  it("returns a public listing, filtered to active listing and seller", async () => {
    maybeSingleMock.mockResolvedValue({
      data: ROW,
      error: null,
    });

    await expect(getListing(CODE)).resolves.toEqual({
      publicId: CODE,
      title: "Floral Midi Dress",
      brand: "Zara",
      priceCents: 1800,
      badge: "sale",
      size: "UK 10",
      material: "Linen",
      category: "Women",
      condition: "Very good",
      tags: ["floral", "summer"],
      sellerId: "seller-1",
      sellerName: "Member 5c78f2",
      description: "Worn twice.",
      photos: [
        { url: "https://example.test/seed/image001.webp", alt: "Dress" },
        { url: "https://example.test/seller/code/img01.webp", alt: null },
      ],
    });
    expect(queryBuilder.order).toHaveBeenCalledWith("position", {
      referencedTable: "listing_images",
    });
    expect(fromMock).toHaveBeenCalledWith("listings");
    expect(selectMock).toHaveBeenCalledWith(
      expect.stringContaining("profiles!inner(status, display_name)"),
    );
    expect(queryBuilder.eq).toHaveBeenCalledWith("public_id", CODE);
    expect(queryBuilder.eq).toHaveBeenCalledWith("status", "active");
    expect(queryBuilder.eq).toHaveBeenCalledWith("profiles.status", "active");
  });

  it("returns a listing with no image and no badge", async () => {
    maybeSingleMock.mockResolvedValue({
      data: { ...ROW, badge: null, listing_images: [] },
      error: null,
    });

    await expect(getListing(CODE)).resolves.toMatchObject({
      badge: null,
      photos: [],
    });
  });

  it("returns a listing with no material and no tags", async () => {
    maybeSingleMock.mockResolvedValue({
      data: { ...ROW, material: null, tags: [] },
      error: null,
    });

    await expect(getListing(CODE)).resolves.toMatchObject({
      material: null,
      tags: [],
    });
  });

  it("returns null when there is no such listing", async () => {
    maybeSingleMock.mockResolvedValue({ data: null, error: null });

    await expect(getListing(CODE)).resolves.toBeNull();
  });

  it("throws when the read fails", async () => {
    maybeSingleMock.mockResolvedValue({
      data: null,
      error: { message: "down" },
    });

    await expect(getListing(CODE)).rejects.toThrow(
      "Could not read the listing",
    );
  });
});
