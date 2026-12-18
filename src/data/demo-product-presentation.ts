/** Stable sample pricing for UI previews only; not catalogue or sale pricing. */
export function getDemoProductPrice(productId: string) {
  const seed = [...productId].reduce(
    (value, character) => value + character.charCodeAt(0),
    0,
  );

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(890 + (seed % 411) * 10);
}
