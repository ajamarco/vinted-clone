import { render, screen } from "@testing-library/react";
import { redirect } from "next/navigation";

import SellPage from "@/app/sell/page";
import { isSignedIn } from "@/lib/auth/is-signed-in";

jest.mock("next/navigation", () => ({ redirect: jest.fn() }));
jest.mock("@/lib/auth/is-signed-in", () => ({ isSignedIn: jest.fn() }));

const isSignedInMock = jest.mocked(isSignedIn);

describe("SellPage", () => {
  it("sends a signed-out visitor to sign in", async () => {
    isSignedInMock.mockResolvedValue(false);
    // The real redirect() throws, which stops the page from rendering.
    jest.mocked(redirect).mockImplementation(() => {
      throw new Error("redirected");
    });

    await expect(SellPage()).rejects.toThrow("redirected");
    expect(redirect).toHaveBeenCalledWith("/sign-in?next=/sell");
  });

  it("shows the placeholder to a signed-in user", async () => {
    isSignedInMock.mockResolvedValue(true);

    render(await SellPage());

    expect(screen.getByRole("main")).toHaveTextContent("Add new listing page");
  });
});
