/** @jest-environment node */
import { getCategories } from "./get-categories";

const orderMock = jest.fn();
const selectMock = jest.fn(() => ({ order: orderMock }));
const fromMock = jest.fn(() => ({ select: selectMock }));
const createClientMock = jest.fn();

jest.mock("@/lib/supabase/server", () => ({
  createClient: (): unknown => createClientMock(),
}));

describe("getCategories", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    createClientMock.mockResolvedValue({ from: fromMock });
  });

  it("returns the categories ordered by position", async () => {
    const categories = [
      { id: 1, name: "Women", slug: "women" },
      { id: 2, name: "Men", slug: "men" },
    ];
    orderMock.mockResolvedValue({ data: categories, error: null });

    await expect(getCategories()).resolves.toEqual(categories);
    expect(fromMock).toHaveBeenCalledWith("categories");
    expect(orderMock).toHaveBeenCalledWith("position");
  });

  it("returns an empty list when the query fails", async () => {
    orderMock.mockResolvedValue({ data: null, error: { message: "denied" } });

    await expect(getCategories()).resolves.toEqual([]);
  });

  it("returns an empty list instead of throwing when Supabase is unreachable", async () => {
    orderMock.mockRejectedValue(new Error("network down"));

    await expect(getCategories()).resolves.toEqual([]);
  });

  it("returns an empty list when the environment is not configured", async () => {
    createClientMock.mockRejectedValue(
      new Error("Missing environment variable NEXT_PUBLIC_SUPABASE_URL"),
    );

    await expect(getCategories()).resolves.toEqual([]);
  });
});
