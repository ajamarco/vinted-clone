import { getAllowedRedirectPath } from "./redirect-paths";

describe("getAllowedRedirectPath", () => {
  it("accepts an allowed path", () => {
    expect(getAllowedRedirectPath("/sell")).toBe("/sell");
  });

  it.each([
    "https://example.com",
    "//example.com",
    "/sell/../x",
    "/sell/",
    "/SELL",
    "/sell?x=1",
    " /sell",
    "",
    null,
    undefined,
    [["/sell", "/sell"]],
  ])("rejects %p", (value) => {
    expect(getAllowedRedirectPath(value)).toBeNull();
  });
});
