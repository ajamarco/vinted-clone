import { formatGbpPrice } from "./format-gbp-price";

describe("formatGbpPrice", () => {
  it.each([
    [0, "£0.00"],
    [1, "£0.01"],
    [1800, "£18.00"],
    [123456, "£1,234.56"],
  ])("formats %i pence as %s", (priceCents, expected) => {
    expect(formatGbpPrice(priceCents)).toBe(expected);
  });

  it.each([-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY])(
    "rejects an invalid pence value",
    (priceCents) => {
      expect(() => formatGbpPrice(priceCents)).toThrow(RangeError);
    },
  );
});
