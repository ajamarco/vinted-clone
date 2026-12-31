/** @jest-environment node */
import { getListing } from "@/lib/listings/get-listing";

const maybeSingleMock = jest.fn();
const queryBuilder = { eq: jest.fn(), maybeSingle: maybeSingleMock };
const selectMock = jest.fn(() => queryBuilder);
const fromMock = jest.fn(() => ({ select: selectMock }));

jest.mock("@/lib/supabase/server", () => ({
  createClient: (): unknown => Promise.resolve({ from: fromMock }),
}));

const CODE = "9f3a7c21b84e";

describe("getListing", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    queryBuilder.eq.mockReturnValue(queryBuilder);
  });

  it("returns a public listing, filtered to active listing and seller", async () => {
    maybeSingleMock.mockResolvedValue({
      data: { public_id: CODE, title: "Floral Midi Dress" },
      error: null,
    });

    await expect(getListing(CODE)).resolves.toEqual({
      publicId: CODE,
      title: "Floral Midi Dress",
    });
    expect(fromMock).toHaveBeenCalledWith("listings");
    expect(selectMock).toHaveBeenCalledWith(
      expect.stringContaining("profiles!inner(status)"),
    );
    expect(queryBuilder.eq).toHaveBeenCalledWith("public_id", CODE);
    expect(queryBuilder.eq).toHaveBeenCalledWith("status", "active");
    expect(queryBuilder.eq).toHaveBeenCalledWith("profiles.status", "active");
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
