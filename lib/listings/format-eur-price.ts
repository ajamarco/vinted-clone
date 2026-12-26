const euroPriceFormatter = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
});

export const formatEurPrice = (priceCents: number): string => {
  if (!Number.isSafeInteger(priceCents) || priceCents < 0) {
    throw new RangeError("Price in cents must be a non-negative integer.");
  }

  return euroPriceFormatter.format(priceCents / 100);
};
