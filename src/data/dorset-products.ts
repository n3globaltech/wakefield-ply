import type { Product } from "@/types/catalogue";

/** Dorset catalogue entries from Price List Version 6.2 (w.e.f. 15.04.2026). */
export const dorsetProducts: Product[] = [
  {
    id: "dorset-flux-gravello",
    slug: "dorset-flux-gravello-customizable-digital-lock",
    name: "Dorset F-Lux Gravello Customizable Digital Lock",
    categorySlug: "door-fittings",
    subcategory: "Smart Door Locks",
    brandSlug: "dorset",
    shortDescription:
      "Customizable brass lever digital lock pairing a knurled Gravello handle with a standalone circular biometric fingerprint module.",
    description:
      "Part of Dorset's F-Lux customizable digital lock series, Gravello separates the solid brass lever handle from the circular biometric ring so interior doors can match architectural handle aesthetics.",
    sku: "FLUX GVE GM",
    images: [
      "/images/products/dorset/flux-gravello-cutout.webp",
      "/images/products/dorset/flux-gravello-door.webp",
    ],
    imageAlt:
      "Dorset F-Lux Gravello customizable digital lock cutout and installed on a walnut door",
    features: [
      "Customizable handle + biometric ring",
      "Solid brass Gravello lever",
      "360° biometric fingerprint ring",
      "LED status halo",
    ],
    finishes: ["Graphite Matt (GM)", "Satin Matt (SN)", "Antique (PT)", "Full Gold (FG)"],
    specifications: [
      { label: "Brand", value: "Dorset" },
      { label: "Series", value: "F-Lux" },
      { label: "Product code", value: "FLUX GVE GM / SN / PT / FG" },
      { label: "MRP (GM / SN / PT)", value: "₹13,870" },
      { label: "MRP (FG)", value: "₹14,480" },
      { label: "Material", value: "Brass" },
    ],
    variants: [
      { id: "flux-gve-gm", label: "Gravello (GM / SN / PT)", sku: "FLUX GVE GM", price: 13870, brand: "Dorset F-Lux" },
      { id: "flux-gve-fg", label: "Gravello Full Gold (FG)", sku: "FLUX GVE FG", price: 14480, brand: "Dorset F-Lux" },
      { id: "flux-cad-gm", label: "Cadila (GM / SN / PT)", sku: "FLUX CAD GM", price: 13055, brand: "Dorset F-Lux" },
      { id: "flux-drp-gm", label: "Drop / Polar (GM / SN / PT)", sku: "FLUX DRP GM", price: 11525, brand: "Dorset F-Lux" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Specifications and MRP sourced from Dorset Price List v6.2 (w.e.f. 15.04.2026). Confirm showroom stock and installation coverage.",
    featured: true,
    published: true,
  },
  {
    id: "dorset-vogue-dg406-mgm",
    slug: "dorset-vogue-plus-dg-406-mgm-digital-lock",
    name: "Dorset Vogue+ DG 406 MGM 7-in-1 Digital Lock",
    categorySlug: "door-fittings",
    subcategory: "Digital Door Locks",
    brandSlug: "dorset",
    shortDescription:
      "Flagship 7-in-1 push-pull digital lock with 3D face, palm vein, biometric, PIN, card, mechanical key, inbuilt Wi-Fi and video display.",
    description:
      "Dorset's flagship Vogue+ push-pull smart lock featuring an integrated surveillance camera and interior video display alongside seven access modes.",
    sku: "DG 406 MGM",
    images: [
      "/images/products/dorset/vogue-dg406-cutout.webp",
      "/images/products/dorset/vogue-dg406-door.webp",
    ],
    imageAlt: "Dorset Vogue+ DG 406 MGM push-pull smart digital lock",
    features: [
      "3D Face Recognition",
      "Palm Vein Recognition",
      "Biometric Fingerprint",
      "PIN Code & RFID Card",
      "Mechanical Key",
      "Inbuilt Wi-Fi",
      "Integrated Video Display & Surveillance Camera",
    ],
    finishes: ["Matte Graphite (MGM)"],
    specifications: [
      { label: "Brand", value: "Dorset" },
      { label: "Series", value: "Vogue+" },
      { label: "Product code", value: "DG 406 MGM" },
      { label: "MRP", value: "₹63,350" },
      { label: "Access modes", value: "7-in-1 (Face + Palm + Bio + PIN + Card + Key + Wi-Fi)" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Specifications and MRP sourced from Dorset Price List v6.2 (w.e.f. 15.04.2026). Confirm showroom stock and installation coverage.",
    featured: true,
    published: true,
  },
  {
    id: "dorset-zest-dg206-mgm",
    slug: "dorset-zest-plus-dg-206-mgm-digital-mortise-lock",
    name: "Dorset Zest+ DG 206 MGM Digital Mortise Lock",
    categorySlug: "door-fittings",
    subcategory: "Digital Door Locks",
    brandSlug: "dorset",
    shortDescription:
      "7-in-1 digital mortise lever lock with face, palm vein, biometric, PIN, card, key, inbuilt Wi-Fi, video display and surveillance camera.",
    description:
      "Lever-handle smart mortise lock from the Zest+ series combining full biometric and facial recognition with an integrated video display and camera.",
    sku: "DG 206 MGM",
    images: [
      "/images/products/dorset/zest-dg206-cutout-v2.webp",
      "/images/products/dorset/zest-dg206-door.webp",
    ],
    imageAlt: "Dorset Zest+ DG 206 MGM digital mortise lock",
    features: [
      "Face + Palm + Biometric",
      "PIN + RFID Card + Key",
      "Inbuilt Wi-Fi",
      "Integrated Video Display & Surveillance Camera",
    ],
    finishes: ["Matte Graphite (MGM)"],
    specifications: [
      { label: "Brand", value: "Dorset" },
      { label: "Series", value: "Zest+" },
      { label: "Product code", value: "DG 206 MGM" },
      { label: "MRP", value: "₹50,975" },
      { label: "Access modes", value: "7-in-1 Mortise" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Specifications and MRP sourced from Dorset Price List v6.2 (w.e.f. 15.04.2026). Confirm showroom stock.",
    featured: false,
    published: true,
  },
  {
    id: "dorset-minimalist-mute-knot",
    slug: "dorset-minimalist-mute-knot-knob",
    name: "Dorset Minimalist Mute Knot Door Knob",
    categorySlug: "door-fittings",
    subcategory: "Mechanical Locks",
    brandSlug: "dorset",
    shortDescription:
      "Minimalist cylindrical knurled door knob engineered for silent latch operation and refined architectural interiors.",
    description:
      "Part of Dorset's Minimalist Mute collection, Knot pairs diamond-knurled tactile grip with quiet latch engineering.",
    sku: "KNTORGM",
    images: [
      "/images/products/dorset/knot-knob-cutout.webp",
      "/images/products/dorset/knot-knob-door.webp",
    ],
    imageAlt: "Dorset Minimalist Mute Knot knurled door knob",
    features: [
      "Diamond-knurled cylindrical grip",
      "Silent mute latch engineering",
      "Minimalist architectural profile",
    ],
    finishes: ["Graphite Matt (GM)", "Brushed Brass (BB)"],
    specifications: [
      { label: "Brand", value: "Dorset" },
      { label: "Series", value: "Minimalist Mute" },
      { label: "Product code", value: "KNTORGM / KNTORBB" },
      { label: "MRP", value: "₹12,725" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Specifications and MRP sourced from Dorset Price List v6.2 (w.e.f. 15.04.2026). Confirm showroom stock.",
    featured: true,
    published: true,
  },
  {
    id: "dorset-minimalist-mute-touch-plus",
    slug: "dorset-minimalist-mute-touch-plus",
    name: "Dorset Minimalist Mute Touch+ Flush Lock",
    categorySlug: "door-fittings",
    subcategory: "Mechanical Locks",
    brandSlug: "dorset",
    shortDescription:
      "Rectangular flush-mounted recessed pull and integrated thumb-turn lock for sleek minimalist and sliding doors.",
    description:
      "Flush architectural door pull and privacy lock from Dorset's Minimalist Mute range, designed for clean, protrusion-free door surfaces.",
    sku: "TPLUS-GM",
    images: [
      "/images/products/dorset/touch-plus-cutout-v2.webp",
      "/images/products/dorset/touch-plus-door.webp",
    ],
    imageAlt: "Dorset Minimalist Mute Touch+ flush lock",
    features: [
      "Flush recessed pull design",
      "Integrated thumb-turn lock",
      "Silent operation",
    ],
    finishes: ["Graphite Matt (GM)", "Antique (PT)", "Satin Matt (SN)"],
    specifications: [
      { label: "Brand", value: "Dorset" },
      { label: "Series", value: "Minimalist Mute" },
      { label: "Product code", value: "TPLUS-GM / TPLUS-PT / TPLUS-SN" },
      { label: "MRP (GM / PT)", value: "₹16,545" },
      { label: "MRP (SN)", value: "₹16,035" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Specifications and MRP sourced from Dorset Price List v6.2 (w.e.f. 15.04.2026). Confirm showroom stock.",
    featured: false,
    published: true,
  },
  {
    id: "dorset-abitare-deco-handle",
    slug: "dorset-abitare-deco-lever-handle",
    name: "Dorset Abitare Deco Designer Lever Handle",
    categorySlug: "door-fittings",
    subcategory: "Mechanical Locks",
    brandSlug: "dorset",
    shortDescription:
      "Italian designer mortise lever handle by Paolo Zani featuring a signature hammered honeycomb texture and India Design Mark Award.",
    description:
      "Interpreted by Italian designer Paolo Zani for Dorset's Abitare collection, Deco combines geometric form with a distinctive dimpled top surface.",
    sku: "DEC OR PT",
    images: [
      "/images/products/dorset/abitare-deco-cutout-v2.webp",
      "/images/products/dorset/abitare-deco-detail.webp",
    ],
    imageAlt: "Dorset Abitare Deco designer lever handle",
    features: [
      "Designed by Paolo Zani (Italy)",
      "India Design Mark Award winner",
      "Hammered honeycomb grip texture",
    ],
    finishes: ["Antique (PT)", "Satin Matt (SN)", "Titanium Matt (TM)"],
    specifications: [
      { label: "Brand", value: "Dorset" },
      { label: "Series", value: "Abitare" },
      { label: "Product code", value: "DEC OR PT / SN / TM" },
      { label: "MRP (PT)", value: "₹5,395" },
      { label: "MRP (SN / TM)", value: "₹6,255" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Specifications and MRP sourced from Dorset Price List v6.2 (w.e.f. 15.04.2026). Confirm showroom stock.",
    featured: false,
    published: true,
  },
  {
    id: "dorset-farretto-madonna-handle",
    slug: "dorset-farretto-madonna-lever-handle",
    name: "Dorset Farretto Madonna Brass Lever Handle",
    categorySlug: "door-fittings",
    subcategory: "Mechanical Locks",
    brandSlug: "dorset",
    shortDescription:
      "'A' Design Award winning sculptural brass lever handle with a flowing, twisted-ribbon ergonomic silhouette.",
    description:
      "Crafted in solid brass under Dorset's Farretto Collection, Madonna brings sculptural fluidity to residential and hospitality doors.",
    sku: "MA OR SN",
    images: ["/images/products/dorset/farretto-madonna-cutout-v2.webp"],
    imageAlt: "Dorset Farretto Madonna brass lever handle",
    features: [
      "'A' Design Award winner",
      "Solid brass construction",
      "Sculptural ergonomic contour",
    ],
    finishes: ["Satin Matt (SN)", "Hamilton Gold (HG)", "Titanium Matt (TM)"],
    specifications: [
      { label: "Brand", value: "Dorset" },
      { label: "Series", value: "Farretto Collection" },
      { label: "Product code", value: "MA OR SN / HG / TM" },
      { label: "MRP (SN / TM)", value: "₹5,225" },
      { label: "MRP (HG)", value: "₹6,040" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Specifications and MRP sourced from Dorset Price List v6.2 (w.e.f. 15.04.2026). Confirm showroom stock.",
    featured: false,
    published: true,
  },
  {
    id: "dorset-boltx-xena-rim-lock",
    slug: "dorset-boltx-xena-rim-lock",
    name: "Dorset BoltX Xena Main-Door Rim Lock",
    categorySlug: "door-fittings",
    subcategory: "Mechanical Locks",
    brandSlug: "dorset",
    shortDescription:
      "Architectural main-door rim lock with chamfered octagonal body, micro-textured grille, diamond thumb-turn, and triple deadbolt.",
    description:
      "Available in Both-Side Key (Xena 201) and Key & Knob (Xena 202) variants, BoltX Xena delivers robust main-door security with refined modern styling.",
    sku: "Xena 201",
    images: [
      "/images/products/dorset/boltx-xena-cutout-v2.webp",
      "/images/products/dorset/boltx-xena-door.webp",
    ],
    imageAlt: "Dorset BoltX Xena main-door rim lock",
    features: [
      "Triple heavy-duty deadbolt",
      "Both Side Key (201) or Key & Knob (202)",
      "Micro-textured grille face",
    ],
    finishes: [
      "Antique (PT)",
      "Satin Matt (SN)",
      "Graphite Matt (GM)",
      "Cognac Bronze (CB)",
      "Champagne (CM)",
    ],
    specifications: [
      { label: "Brand", value: "Dorset" },
      { label: "Series", value: "BoltX" },
      { label: "Product code", value: "Xena 201 / Xena 202" },
      { label: "MRP (Xena 201)", value: "₹3,890 – ₹5,140" },
      { label: "MRP (Xena 202)", value: "₹3,570 – ₹4,895" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Specifications and MRP sourced from Dorset Price List v6.2 (w.e.f. 15.04.2026). Confirm showroom stock.",
    featured: false,
    published: true,
  },
  {
    id: "dorset-pro-hl-kaira-lockset",
    slug: "dorset-pro-hl-kaira-combo-lock-set",
    name: "Dorset Pro Collection HL Kaira-X Combo Lock Set",
    categorySlug: "door-fittings",
    subcategory: "Mechanical Locks",
    brandSlug: "dorset",
    shortDescription:
      "Complete 8-inch rectangular backplate mortise lever handle set bundled with mortise lock body and 60mm or 70mm Euro cylinder.",
    description:
      "All-in-one combo lock set from Dorset's Pro Collection (HL Series), combining an 8-inch plate handle with a mortise lock body and selectable cylinder configuration.",
    sku: "HL KAI",
    images: [
      "/images/products/dorset/pro-hl-lockset-cutout.webp",
      "/images/products/dorset/pro-hl-lockset-door.webp",
    ],
    imageAlt: "Dorset Pro Collection HL Series 8-inch combo lock set",
    features: [
      "8-inch plate handle pair",
      "Bundled mortise lock body",
      "60mm / 70mm Euro cylinder options",
    ],
    finishes: ["Graphite Matt / Hamilton Gold (GMHG)", "Graphite Matt / Wood (GMWD)"],
    specifications: [
      { label: "Brand", value: "Dorset" },
      { label: "Series", value: "Pro Collection (HL 8\" On Plate)" },
      { label: "Product code", value: "HL KAI / HL ZAM" },
      { label: "MRP (HL KAI)", value: "₹4,015 – ₹4,145" },
      { label: "MRP (HL ZAM)", value: "₹3,895 – ₹4,030" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Specifications and MRP sourced from Dorset Price List v6.2 (w.e.f. 15.04.2026). Confirm showroom stock.",
    featured: true,
    published: true,
  },
  {
    id: "dorset-dc60-door-closer",
    slug: "dorset-dc-60-smart-door-closer",
    name: "Dorset DC 60 Smart Hydraulic Door Closer",
    categorySlug: "door-fittings",
    subcategory: "Door Fittings",
    brandSlug: "dorset",
    shortDescription:
      "Compact hydraulic overhead door closer rated for doors up to 60 Kg with smooth, controlled closing speed.",
    description:
      "Reliable overhead door control system engineered for residential and commercial wooden or metal doors up to 60 Kg.",
    sku: "DC 60",
    images: [
      "/images/products/dorset/dc60-door-closer-cutout.webp",
      "/images/products/dorset/dc60-door-closer-door.webp",
    ],
    imageAlt: "Dorset DC 60 smart hydraulic door closer",
    features: [
      "60 Kg door weight capacity",
      "Hydraulic speed & latch control",
      "Articulated scissor arm",
    ],
    finishes: ["Silver Satin (SS)", "Graphite Matt (GM)"],
    specifications: [
      { label: "Brand", value: "Dorset" },
      { label: "Series", value: "Door Control Systems" },
      { label: "Product code", value: "DC 60" },
      { label: "MRP (SS)", value: "₹1,940" },
      { label: "MRP (GM)", value: "₹2,160" },
      { label: "Capacity", value: "60 Kg" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Specifications and MRP sourced from Dorset Price List v6.2 (w.e.f. 15.04.2026). Confirm showroom stock.",
    featured: true,
    published: true,
  },
];
