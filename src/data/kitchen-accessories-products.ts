import type { Product } from "@/types/catalogue";

export type KitchenHotspot = {
  id: string;
  productId: string;
  label: string;
  shortTag: string;
  /** Percentage coordinates (0–100) for desktop 16:9 kitchen image */
  desktop: { x: number; y: number };
  /** Percentage coordinates (0–100) for mobile 3:4 kitchen image */
  mobile: { x: number; y: number };
  showDotOnMobile?: boolean;
};

/**
 * Curated Kitchen Accessories across Wakefield's partner brands:
 * Dorset (iWay: iTu, iBox, iWave, iForm, iBin, iLift), Ozone, and Hettich.
 */
export const kitchenAccessoriesProducts: Product[] = [
  {
    id: "dorset-itu-pantry-duo",
    slug: "dorset-itu-pantry-duo-600",
    name: "Dorset iTu Pantry Duo Tall Unit (600 mm)",
    categorySlug: "kitchen-accessories",
    subcategory: "Tall Units",
    brandSlug: "dorset",
    sku: "ITUPDG600",
    shortDescription:
      "Full-height soft-close glass-sided larder pantry unit with dual-frame baskets that glide forward automatically when opened.",
    description:
      "Engineered for bulk grocery and dry-goods storage in 600 mm tall cabinets. Features a dual-frame setup—inner baskets and door-mounted racks—with smooth soft-close runners.",
    images: ["/images/products/kitchen/pantry-duo.webp"],
    imageAlt: "Dorset iTu Pantry Duo 600mm tall larder unit",
    features: [
      "Glass-sided soft-close baskets",
      "Dual-frame automatic forward glide",
      "480 × 1820 mm cabinet fit",
      "Anthracite Grey finish",
    ],
    finishes: ["Grey (Glass Soft Close)"],
    specifications: [
      { label: "Brand", value: "Dorset (iWay — iTu)" },
      { label: "Product code", value: "ITUPDG600 (450 mm: ITUPDG450)" },
      { label: "MRP", value: "₹30,375 (450 mm: ₹27,925)" },
      { label: "Dimensions", value: "480 × 1820 mm (for 600 mm cabinet)" },
      { label: "Mechanism", value: "Soft-close full extension" },
    ],
    variants: [
      { id: "pantry-450", label: "Pantry Duo 450 mm", sku: "ITUPDG450", price: 27925, brand: "Dorset iTu", dimensions: "380 × 1820 mm" },
      { id: "pantry-600", label: "Pantry Duo 600 mm", sku: "ITUPDG600", price: 30375, brand: "Dorset iTu", dimensions: "480 × 1820 mm" },
      { id: "pantry-frame", label: "Pull-Out Larder Frame + Basket", sku: "ITUPOLPF13", price: 16315, brand: "Dorset iTu" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Specifications and MRP sourced from Dorset Price List v6.2 (p. 29). Confirm showroom stock.",
    featured: false,
    published: true,
  },
  {
    id: "dorset-ilift-bifold-90n",
    slug: "dorset-ilift-bifold-overhead-liftup",
    name: "Dorset iLift Bi-Fold Overhead Lift-Up System",
    categorySlug: "kitchen-accessories",
    subcategory: "Lift-Up Mechanisms",
    brandSlug: "dorset",
    sku: "ILBIFD90N",
    shortDescription:
      "Soft-close bi-fold lift-up mechanism for wide overhead wall cabinets, keeping tall doors out of head-height reach.",
    description:
      "Ideal for upper wall cabinets where two-part doors fold upward effortlessly and hold at any angle with balanced 90N or 150N resistance.",
    images: ["/images/products/kitchen/bifold-liftup.webp"],
    imageAlt: "Dorset iLift Bi-Fold Liftup overhead cabinet mechanism",
    features: [
      "Bi-fold upward folding action",
      "Smooth soft-close dampening",
      "Available in 90N (Medium) & 150N (Heavy)",
    ],
    finishes: ["Anthracite / Metallic Grey"],
    specifications: [
      { label: "Brand", value: "Dorset (iWay — iLift)" },
      { label: "Product code", value: "ILBIFD90N / ILBIFD150N" },
      { label: "MRP", value: "₹10,695 (90N) / ₹11,795 (150N)" },
      { label: "Load rating", value: "Medium Weight 90N / Heavy Weight 150N" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Specifications and MRP sourced from Dorset Price List v6.2 (p. 20). Confirm showroom stock.",
    featured: false,
    published: true,
  },
  {
    id: "dorset-ibox-bottle-pullout-2t",
    slug: "dorset-ibox-bottle-pullout-glass-250",
    name: "Dorset iBox 2-Tier Glass Bottle Pull-Out (250 mm)",
    categorySlug: "kitchen-accessories",
    subcategory: "Pull-Out Systems",
    brandSlug: "dorset",
    sku: "BPO2T250N",
    shortDescription:
      "Slim 2-tier glass-sided base pull-out designed beside the hob for cooking oils, sauces, and tall condiment bottles.",
    description:
      "Maximizes narrow 200–300 mm base cabinet gaps with tempered glass side panels, anti-tip bottle rails, and full-extension soft-close runners.",
    images: ["/images/products/kitchen/bottle-pullout.webp"],
    imageAlt: "Dorset iBox 2-Tier glass bottle pull-out",
    features: [
      "2-tier tempered glass side rails",
      "Soft-close full-extension slides",
      "Available in 200 / 250 / 300 mm widths",
    ],
    finishes: ["Anthracite + Glass"],
    specifications: [
      { label: "Brand", value: "Dorset (iWay — iBox)" },
      { label: "Product code", value: "BPO2T250N (2-Tier) / BPO3T250N (3-Tier)" },
      { label: "MRP", value: "₹8,995 (2-Tier 250 mm) / ₹9,895 (3-Tier)" },
      { label: "Cabinet width", value: "250 mm (also 200 mm & 300 mm)" },
    ],
    variants: [
      { id: "bpo-200-2t", label: "200 mm · 2-Tier Glass", sku: "BPO2T200N", price: 8655, brand: "Dorset iBox" },
      { id: "bpo-250-2t", label: "250 mm · 2-Tier Glass", sku: "BPO2T250N", price: 8995, brand: "Dorset iBox" },
      { id: "bpo-250-3t", label: "250 mm · 3-Tier Glass", sku: "BPO3T250N", price: 9895, brand: "Dorset iBox" },
      { id: "bpo-300-3t", label: "300 mm · 3-Tier Glass", sku: "BPO3T300N", price: 10790, brand: "Dorset iBox" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Specifications and MRP sourced from Dorset Price List v6.2 (p. 31). Confirm showroom stock.",
    featured: false,
    published: true,
  },
  {
    id: "hettich-innotech-atira-cutlery",
    slug: "hettich-innotech-atira-cutlery-drawer",
    name: "Hettich InnoTech Atira Drawer + Cutlery Tray",
    categorySlug: "kitchen-accessories",
    subcategory: "Cutlery Trays",
    brandSlug: "hettich",
    sku: "INNOTECH-ATIRA-600",
    shortDescription:
      "Double-walled steel drawer system on Quadro soft-close runners paired with a modular anthracite cutlery organizer.",
    description:
      "Hettich's signature sharp-contoured InnoTech Atira drawer platform in Anthracite, fitted with full-extension Quadro runners and a segmented cutlery tray (also compatible with Dorset iForm ICT600).",
    images: [
      "/images/products/kitchen/cutlery-drawer.webp",
      "/images/brands/hettich-drawer-organizer.webp",
    ],
    imageAlt: "Hettich InnoTech Atira drawer with cutlery organizer",
    features: [
      "Double-walled steel drawer sides",
      "Quadro silent soft-close runners",
      "Modular cutlery & utensil dividers",
    ],
    finishes: ["Anthracite", "Silver", "White"],
    specifications: [
      { label: "Brand", value: "Hettich (InnoTech Atira)" },
      { label: "Compatible Dorset Tray", value: "ICT600 (600 mm) — ₹816" },
      { label: "Runner system", value: "Quadro Full Extension Soft-Close" },
      { label: "Cabinet width", value: "450 – 900 mm" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Product details verified against Hettich India InnoTech Atira specifications. Confirm Wakefield showroom pricing.",
    featured: false,
    published: true,
  },
  {
    id: "ozone-rolling-shutter-600",
    slug: "ozone-kitchen-rolling-shutter-600",
    name: "Ozone / Dorset Rolling Shutter Appliance Unit (600 mm)",
    categorySlug: "kitchen-accessories",
    subcategory: "Rolling Shutters",
    brandSlug: "ozone",
    sku: "OE-RS-M-600",
    shortDescription:
      "Countertop tambour rolling shutter unit that conceals coffee makers, mixers, and small appliances cleanly behind a smooth vertical track.",
    description:
      "Space-saving vertical tambour shutter system with auto-hold stop at any height. Available in matte Black, Silver, and Grey across Ozone OE-RS-M and Dorset iForm RSBL600 series.",
    images: ["/images/products/kitchen/rolling-shutter.webp"],
    imageAlt: "Rolling shutter countertop appliance cabinet",
    features: [
      "Smooth vertical tambour track",
      "Auto-hold at any opening height",
      "Conceals countertop appliances",
    ],
    finishes: ["Matte Black", "Silver", "Anthracite Grey"],
    specifications: [
      { label: "Brand", value: "Ozone (OE-RS-M) / Dorset (RSBL600)" },
      { label: "Dorset Reference MRP", value: "₹13,855 (600 mm)" },
      { label: "Widths", value: "450 mm / 600 mm / 900 mm" },
      { label: "Material", value: "Anodized Aluminium / High-Grade PVC" },
    ],
    variants: [
      { id: "rs-450", label: "450 mm · Black / Silver / Grey", sku: "RSBL450", price: 12790, brand: "Dorset / Ozone" },
      { id: "rs-600", label: "600 mm · Black / Silver / Grey", sku: "RSBL600", price: 13855, brand: "Dorset / Ozone" },
      { id: "rs-900", label: "900 mm · Black / Silver / Grey", sku: "RSBL900", price: 15330, brand: "Dorset / Ozone" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Cross-referenced from Ozone India & Dorset Price List v6.2 (p. 30). Confirm finish and size in showroom.",
    featured: false,
    published: true,
  },
  {
    id: "dorset-iwave-magic-corner",
    slug: "dorset-iwave-universal-magic-corner",
    name: "Dorset iWave Universal Magic Corner (900 mm)",
    categorySlug: "kitchen-accessories",
    subcategory: "Corner Units",
    brandSlug: "dorset",
    sku: "IWAVEUMCG-F",
    shortDescription:
      "Soft-close blind-corner mechanism that swings inner glass-sided baskets forward out of L-shaped corner cabinets.",
    description:
      "Eliminates dead space in L-shaped and U-shaped kitchens. Opening the door smoothly glides both front and rear baskets into full view for effortless pot and pan access.",
    images: ["/images/products/kitchen/magic-corner.webp"],
    imageAlt: "Dorset iWave Universal Magic Corner 900mm",
    features: [
      "Universal left/right blind-corner fit",
      "Glass-sided soft-close baskets",
      "High load capacity for heavy cookware",
    ],
    finishes: ["Grey Frame + Glass Baskets"],
    specifications: [
      { label: "Brand", value: "Dorset (iWay — iWave)" },
      { label: "Product code", value: "IWAVEUMCG-F (Frame) + IWAVEUMCG-B (Basket)" },
      { label: "MRP", value: "₹17,350 (Frame) + ₹5,785 (Basket)" },
      { label: "Cabinet size", value: "900 mm blind corner" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Specifications and MRP sourced from Dorset Price List v6.2 (p. 29). Confirm showroom stock.",
    featured: false,
    published: true,
  },
  {
    id: "dorset-ibin-14l-waste-bin",
    slug: "dorset-ibin-ss-waste-bin-14l",
    name: "Dorset iBin Pull-Out SS Waste Bin (14 Ltr)",
    categorySlug: "kitchen-accessories",
    subcategory: "Waste Bins",
    brandSlug: "dorset",
    sku: "IBIN14L",
    shortDescription:
      "Under-counter stainless-steel and removable inner-bucket pull-out waste bin for hygienic, concealed kitchen disposal.",
    description:
      "Mounts neatly inside under-sink or prep-zone base cabinets with a brushed stainless-steel outer housing and an easy-to-clean 14-litre removable inner bin.",
    images: ["/images/products/kitchen/waste-bin.webp"],
    imageAlt: "Dorset iBin 14L stainless steel pull-out waste bin",
    features: [
      "Brushed stainless-steel housing",
      "Removable 14L inner bucket",
      "Concealed under-sink installation",
    ],
    finishes: ["Stainless Steel + Anthracite Bucket"],
    specifications: [
      { label: "Brand", value: "Dorset (iWay — iBin)" },
      { label: "Product code", value: "IBIN14L" },
      { label: "MRP", value: "₹3,495" },
      { label: "Capacity", value: "14 Litres" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Specifications and MRP sourced from Dorset Price List v6.2 (p. 29). Confirm showroom stock.",
    featured: false,
    published: true,
  },
];

/** Exact hotspot positions calibrated to desktop 16:9 and mobile 3:4 kitchen images. */
export const kitchenHotspots: KitchenHotspot[] = [
  {
    id: "hotspot-pantry",
    productId: "dorset-itu-pantry-duo",
    label: "Tall Larder Pantry Unit",
    shortTag: "Pantry",
    desktop: { x: 17, y: 49 },
    mobile: { x: 20, y: 49 },
  },
  {
    id: "hotspot-liftup",
    productId: "dorset-ilift-bifold-90n",
    label: "Bi-Fold Overhead Lift-Up",
    shortTag: "Lift-Up",
    desktop: { x: 35, y: 24 },
    mobile: { x: 45, y: 20 },
  },
  {
    id: "hotspot-bottle",
    productId: "dorset-ibox-bottle-pullout-2t",
    label: "2-Tier Bottle Pull-Out",
    shortTag: "Bottle Rack",
    desktop: { x: 36, y: 76 },
    mobile: { x: 29, y: 76 },
  },
  {
    id: "hotspot-cutlery",
    productId: "hettich-innotech-atira-cutlery",
    label: "Drawer & Cutlery Tray",
    shortTag: "Cutlery Drawer",
    desktop: { x: 50, y: 65 },
    mobile: { x: 50, y: 65 },
  },
  {
    id: "hotspot-shutter",
    productId: "ozone-rolling-shutter-600",
    label: "Rolling Shutter Unit",
    shortTag: "Rolling Shutter",
    desktop: { x: 70, y: 31 },
    mobile: { x: 78, y: 38 },
  },
  {
    id: "hotspot-corner",
    productId: "dorset-iwave-magic-corner",
    label: "Universal Magic Corner",
    shortTag: "Magic Corner",
    desktop: { x: 69, y: 76 },
    mobile: { x: 71, y: 76 },
  },
  {
    id: "hotspot-bin",
    productId: "dorset-ibin-14l-waste-bin",
    label: "Pull-Out Waste Bin",
    shortTag: "Waste Bin",
    desktop: { x: 88, y: 75 },
    mobile: { x: 88, y: 75 },
    showDotOnMobile: false,
  },
];
