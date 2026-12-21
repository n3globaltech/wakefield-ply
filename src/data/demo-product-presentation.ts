const catalogMrpOverrides: Record<string, number> = {
  "dorset-flux-gravello": 13870,
  "dorset-vogue-dg406-mgm": 63350,
  "dorset-zest-dg206-mgm": 50975,
  "dorset-minimalist-mute-knot": 12725,
  "dorset-minimalist-mute-touch-plus": 16545,
  "dorset-abitare-deco-handle": 5395,
  "dorset-farretto-madonna-handle": 5225,
  "dorset-boltx-xena-rim-lock": 3890,
  "dorset-pro-hl-kaira-lockset": 4015,
  "dorset-dc60-door-closer": 1940,
};

/** Stable sample pricing for UI previews only; not catalogue or sale pricing. */
export function getDemoProductPriceAmount(productId: string) {
  if (productId in catalogMrpOverrides) {
    return catalogMrpOverrides[productId];
  }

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
