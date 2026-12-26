import { formatEurPrice } from "./format-eur-price";

describe("formatEurPrice", () => {
  it.each([
    [0, "€0.00"],
    [1, "€0.01"],
    [1800, "€18.00"],
    [123456, "€1,234.56"],
  ])("formats %i cents as %s", (priceCents, expected) => {
    expect(formatEurPrice(priceCents)).toBe(expected);
  });

  it.each([-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY])(
    "rejects an invalid cent value",
    (priceCents) => {
      expect(() => formatEurPrice(priceCents)).toThrow(RangeError);
    },
  );
});
