/** Stable sample pricing for UI previews only; not catalogue or sale pricing. */
export function getDemoProductPriceAmount(productId: string) {
  const seed = [...productId].reduce(
    (value, character) => value + character.charCodeAt(0),
    0,
  );

  return 890 + (seed % 411) * 10;
}

export function getDemoProductPrice(productId: string) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(getDemoProductPriceAmount(productId));
}
