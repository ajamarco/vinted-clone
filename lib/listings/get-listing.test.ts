/** @jest-environment node */
import { getListing } from "@/lib/listings/get-listing";

const maybeSingleMock = jest.fn();
const queryBuilder = {
  eq: jest.fn(),
  order: jest.fn(),
  limit: jest.fn(),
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
  title: "Floral Midi Dress",
  brand: "Zara",
  price_cents: 1800,
  badge: "sale",
  listing_images: [{ storage_path: "seed/image001.webp", alt_text: "Dress" }],
};

describe("getListing", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    queryBuilder.eq.mockReturnValue(queryBuilder);
    queryBuilder.order.mockReturnValue(queryBuilder);
    queryBuilder.limit.mockReturnValue(queryBuilder);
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
      photo: {
        url: "https://example.test/seed/image001.webp",
        alt: "Dress",
      },
    });
    expect(queryBuilder.order).toHaveBeenCalledWith("position", {
      referencedTable: "listing_images",
    });
    expect(queryBuilder.limit).toHaveBeenCalledWith(1, {
      referencedTable: "listing_images",
    });
    expect(fromMock).toHaveBeenCalledWith("listings");
    expect(selectMock).toHaveBeenCalledWith(
      expect.stringContaining("profiles!inner(status)"),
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
      photo: null,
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
