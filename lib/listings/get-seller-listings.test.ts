/** @jest-environment node */
import { getSellerListings } from "@/lib/listings/get-seller-listings";

const limitMock = jest.fn();
const queryBuilder = {
  eq: jest.fn(),
  neq: jest.fn(),
  order: jest.fn(),
  limit: limitMock,
};

jest.mock("@/lib/supabase/server", () => ({
  createClient: (): unknown =>
    Promise.resolve({
      from: () => ({ select: () => queryBuilder }),
      storage: {
        from: () => ({
          getPublicUrl: (path: string) => ({
            data: { publicUrl: `https://example.test/${path}` },
          }),
        }),
      },
    }),
}));

const SELLER_ID = "5c78f2aa-0000-4000-8000-000000000000";
const CODE = "9f3a7c21b84e";
const ROW = {
  id: 12,
  public_id: "0a1b2c3d4e5f",
  brand: "Zara",
  price_cents: 1800,
  condition: "Like new",
  title: "Floral Midi Dress",
  size: "UK 12",
  badge: null,
  listing_images: [{ storage_path: "seed/image001.webp" }],
};

describe("getSellerListings", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    queryBuilder.eq.mockReturnValue(queryBuilder);
    queryBuilder.neq.mockReturnValue(queryBuilder);
    queryBuilder.order.mockReturnValue(queryBuilder);
    limitMock.mockResolvedValue({ data: [ROW], error: null });
  });

  it("returns up to four of the seller's other public listings", async () => {
    await expect(getSellerListings(SELLER_ID, CODE)).resolves.toEqual([
      {
        id: 12,
        publicId: "0a1b2c3d4e5f",
        brand: "Zara",
        priceCents: 1800,
        condition: "Like new",
        title: "Floral Midi Dress",
        size: "UK 12",
        imageUrl: "https://example.test/seed/image001.webp",
      },
    ]);

    expect(queryBuilder.eq).toHaveBeenCalledWith("seller_id", SELLER_ID);
    expect(queryBuilder.neq).toHaveBeenCalledWith("public_id", CODE);
    expect(queryBuilder.eq).toHaveBeenCalledWith("status", "active");
    expect(queryBuilder.eq).toHaveBeenCalledWith("profiles.status", "active");
    expect(queryBuilder.eq).toHaveBeenCalledWith("listing_images.position", 0);
    expect(limitMock).toHaveBeenCalledWith(4);
  });

  it("returns an empty list when the query fails", async () => {
    limitMock.mockResolvedValue({ data: null, error: { message: "denied" } });

    await expect(getSellerListings(SELLER_ID, CODE)).resolves.toEqual([]);
  });

  it("returns an empty list when Supabase is unreachable", async () => {
    limitMock.mockRejectedValue(new Error("network down"));

    await expect(getSellerListings(SELLER_ID, CODE)).resolves.toEqual([]);
  });
});
