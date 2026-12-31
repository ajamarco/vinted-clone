const poundPriceFormatter = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

export const formatGbpPrice = (priceCents: number): string => {
  if (!Number.isSafeInteger(priceCents) || priceCents < 0) {
    throw new RangeError("Price in pence must be a non-negative integer.");
  }

  return poundPriceFormatter.format(priceCents / 100);
};
