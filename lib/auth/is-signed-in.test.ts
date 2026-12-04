/** @jest-environment node */
import { isSignedIn } from "./is-signed-in";

const getClaimsMock = jest.fn();
const createClientMock = jest.fn();

jest.mock("@/lib/supabase/server", () => ({
  createClient: (): unknown => createClientMock(),
}));

describe("isSignedIn", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    createClientMock.mockResolvedValue({ auth: { getClaims: getClaimsMock } });
  });

  it("is true when Supabase validates the claims", async () => {
    getClaimsMock.mockResolvedValue({
      data: { claims: { sub: "user-id" } },
      error: null,
    });

    await expect(isSignedIn()).resolves.toBe(true);
  });

  it("is false for a visitor with no session", async () => {
    getClaimsMock.mockResolvedValue({
      data: null,
      error: { name: "AuthSessionMissingError" },
    });

    await expect(isSignedIn()).resolves.toBe(false);
  });

  it("is false when the claims are empty", async () => {
    getClaimsMock.mockResolvedValue({ data: null, error: null });

    await expect(isSignedIn()).resolves.toBe(false);
  });

  it("is false instead of throwing when Supabase is unreachable", async () => {
    getClaimsMock.mockRejectedValue(new Error("network down"));

    await expect(isSignedIn()).resolves.toBe(false);
  });

  it("is false instead of throwing when the environment is not configured", async () => {
    createClientMock.mockRejectedValue(
      new Error("Missing environment variable NEXT_PUBLIC_SUPABASE_URL"),
    );

    await expect(isSignedIn()).resolves.toBe(false);
  });
});
