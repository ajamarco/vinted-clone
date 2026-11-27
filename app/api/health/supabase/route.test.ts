/** @jest-environment node */
import { GET } from "./route";
import { checkSupabaseConnection } from "@/lib/supabase/check-connection";

jest.mock("@/lib/supabase/check-connection");

const checkMock = jest.mocked(checkSupabaseConnection);

describe("GET /api/health/supabase", () => {
  it("responds 200 with ok true when connected", async () => {
    checkMock.mockResolvedValue({ ok: true });

    const response = await GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true });
  });

  it("responds 503 without internal details when the check fails", async () => {
    checkMock.mockResolvedValue({ ok: false, reason: "secret detail" });

    const response = await GET();

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toEqual({ ok: false });
  });
});
