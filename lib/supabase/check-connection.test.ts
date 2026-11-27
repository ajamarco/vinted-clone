/** @jest-environment node */
import { checkSupabaseConnection } from "./check-connection";

const fetchMock = jest.fn();

describe("checkSupabaseConnection", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "test-key";
    global.fetch = fetchMock;
    fetchMock.mockReset();
  });

  it("returns ok when Supabase answers", async () => {
    fetchMock.mockResolvedValue({ ok: true, status: 200 });

    await expect(checkSupabaseConnection()).resolves.toEqual({ ok: true });
  });

  it("returns a failure when Supabase answers with an error status", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 500 });

    await expect(checkSupabaseConnection()).resolves.toEqual({
      ok: false,
      reason: "Supabase responded with status 500",
    });
  });

  it("returns a failure instead of throwing when the request fails", async () => {
    fetchMock.mockRejectedValue(new Error("network down"));

    await expect(checkSupabaseConnection()).resolves.toEqual({
      ok: false,
      reason: "Could not reach Supabase",
    });
  });

  it("returns a failure when the environment is not configured", async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;

    await expect(checkSupabaseConnection()).resolves.toEqual({
      ok: false,
      reason: "Missing environment variable NEXT_PUBLIC_SUPABASE_URL",
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
