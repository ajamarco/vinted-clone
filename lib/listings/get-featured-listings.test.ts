/** @jest-environment node */
import { getFeaturedListings } from "./get-featured-listings";

const limitMock = jest.fn();
const queryBuilder = {
  eq: jest.fn(),
  order: jest.fn(),
  limit: limitMock,
};
const selectMock = jest.fn(() => queryBuilder);
const fromMock = jest.fn(() => ({ select: selectMock }));
const getPublicUrlMock = jest.fn();
const storageFromMock = jest.fn(() => ({
  getPublicUrl: getPublicUrlMock,
}));
const createClientMock = jest.fn();

jest.mock("@/lib/supabase/server", () => ({
  createClient: (): unknown => createClientMock(),
}));

const listingRow = {
  id: 12,
  public_id: "9f3a7c21b84e",
  brand: "Zara",
  price_cents: 1800,
  condition: "Like new",
  title: "Floral Midi Dress",
  size: "UK 12",
  badge: "sale",
  listing_images: [{ storage_path: "seed/image001.webp" }],
};

describe("getFeaturedListings", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    queryBuilder.eq.mockReturnValue(queryBuilder);
    queryBuilder.order.mockReturnValue(queryBuilder);
    limitMock.mockResolvedValue({ data: [listingRow], error: null });
    getPublicUrlMock.mockReturnValue({
      data: {
        publicUrl:
          "https://example.supabase.co/storage/v1/object/public/listing-images/seed/image001.webp",
      },
    });
    createClientMock.mockResolvedValue({
      from: fromMock,
      storage: { from: storageFromMock },
    });
  });

  it("maps featured database rows to listing cards", async () => {
    await expect(getFeaturedListings()).resolves.toEqual([
      {
        id: 12,
        publicId: "9f3a7c21b84e",
        brand: "Zara",
        priceCents: 1800,
        condition: "Like new",
        title: "Floral Midi Dress",
        size: "UK 12",
        badge: "sale",
        imageUrl:
          "https://example.supabase.co/storage/v1/object/public/listing-images/seed/image001.webp",
      },
    ]);

    expect(fromMock).toHaveBeenCalledWith("listings");
    expect(queryBuilder.eq).toHaveBeenCalledWith("status", "active");
    expect(queryBuilder.eq).toHaveBeenCalledWith("profiles.status", "active");
    expect(selectMock).toHaveBeenCalledWith(
      expect.stringContaining("profiles!inner(status)"),
    );
    expect(queryBuilder.eq).toHaveBeenCalledWith("is_featured", true);
    expect(queryBuilder.eq).toHaveBeenCalledWith("listing_images.position", 0);
    expect(limitMock).toHaveBeenCalledWith(10);
    expect(storageFromMock).toHaveBeenCalledWith("listing-images");
    expect(getPublicUrlMock).toHaveBeenCalledWith("seed/image001.webp");
  });

  it("excludes rows without a cover image", async () => {
    limitMock.mockResolvedValue({
      data: [{ ...listingRow, listing_images: [] }],
      error: null,
    });

    await expect(getFeaturedListings()).resolves.toEqual([]);
  });

  it("returns an empty list when the query fails", async () => {
    limitMock.mockResolvedValue({ data: null, error: { message: "denied" } });

    await expect(getFeaturedListings()).resolves.toEqual([]);
  });

  it("returns an empty list when Supabase is unreachable", async () => {
    limitMock.mockRejectedValue(new Error("network down"));

    await expect(getFeaturedListings()).resolves.toEqual([]);
  });

  it("returns an empty list when creating the client throws", async () => {
    createClientMock.mockRejectedValue(
      new Error("Missing environment variable NEXT_PUBLIC_SUPABASE_URL"),
    );

    await expect(getFeaturedListings()).resolves.toEqual([]);
  });
});
