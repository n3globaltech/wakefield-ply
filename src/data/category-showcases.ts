import type { CategorySlug } from "@/types/catalogue";
import { kitchenHotspots } from "./kitchen-accessories-products";

export type CategoryHotspot = {
  id: string;
  productId: string;
  label: string;
  shortTag: string;
  desktop: { x: number; y: number };
  mobile: { x: number; y: number };
  showDotOnMobile?: boolean;
};

export type CategoryShowcaseConfig = {
  title: string;
  desktopImage: string;
  mobileImage: string;
  hotspots: CategoryHotspot[];
};

export const categoryShowcases: Record<CategorySlug, CategoryShowcaseConfig> = {
  "kitchen-accessories": {
    title: "Interactive Kitchen Setup — Tap any dot to zoom & view product",
    desktopImage: "/images/categories/kitchen-accessories/kitchen-showcase-desktop.webp",
    mobileImage: "/images/categories/kitchen-accessories/kitchen-showcase-mobile.webp",
    hotspots: kitchenHotspots,
  },
  "door-fittings": {
    title: "Interactive Door Hardware Setup — Tap any dot to zoom & view product",
    desktopImage: "/images/categories/door-fittings/door-fittings-showcase-desktop.webp",
    mobileImage: "/images/categories/door-fittings/door-fittings-showcase-mobile.webp",
    hotspots: [
      {
        id: "df-vogue",
        productId: "dorset-vogue-dg406-mgm",
        label: "Vogue+ 7-in-1 Push-Pull Lock",
        shortTag: "Vogue+ Lock",
        desktop: { x: 24, y: 56 },
        mobile: { x: 49, y: 31 },
      },
      {
        id: "df-flux",
        productId: "dorset-flux-gravello",
        label: "F-Lux Customizable Digital Lock",
        shortTag: "F-Lux Lock",
        desktop: { x: 39, y: 56 },
        mobile: { x: 77, y: 31 },
      },
      {
        id: "df-touch",
        productId: "dorset-minimalist-mute-touch-plus",
        label: "Minimalist Mute Touch+ Flush Lock",
        shortTag: "Touch+ Pull",
        desktop: { x: 61, y: 56 },
        mobile: { x: 22, y: 81 },
      },
      {
        id: "df-closer",
        productId: "dorset-dc60-door-closer",
        label: "DC 60 Hydraulic Door Closer",
        shortTag: "Door Closer",
        desktop: { x: 79, y: 28 },
        mobile: { x: 58, y: 58 },
      },
      {
        id: "df-pro",
        productId: "dorset-pro-hl-kaira-lockset",
        label: "Pro Collection HL Combo Lockset",
        shortTag: "HL Lockset",
        desktop: { x: 83, y: 57 },
        mobile: { x: 67, y: 82 },
      },
    ],
  },
  hardware: {
    title: "Interactive Wardrobe & Furniture Hardware — Tap any dot to zoom & view product",
    desktopImage: "/images/categories/hardware/hardware-showcase-desktop.webp",
    mobileImage: "/images/categories/hardware/hardware-showcase-mobile.webp",
    hotspots: [
      {
        id: "hw-sliding",
        productId: "hw-dorset-iflow-sliding",
        label: "iFlow Wardrobe Sliding System",
        shortTag: "Sliding Track",
        desktop: { x: 18, y: 12 },
        mobile: { x: 36, y: 10 },
      },
      {
        id: "hw-hinge",
        productId: "hw-dorset-igen-hinge",
        label: "iGen SS 3D Soft-Close Hinge",
        shortTag: "3D Hinge",
        desktop: { x: 45, y: 26 },
        mobile: { x: 90, y: 16 },
      },
      {
        id: "hw-drawer",
        productId: "hw-dorset-ibox-drawer",
        label: "iBox Anthracite Drawer System",
        shortTag: "Drawer Box",
        desktop: { x: 60, y: 74 },
        mobile: { x: 20, y: 90 },
      },
      {
        id: "hw-bed",
        productId: "hw-dorset-itrax-bed-fitting",
        label: "iTrax Hydraulic Bed Lift Frame",
        shortTag: "Bed Lift",
        desktop: { x: 87, y: 56 },
        mobile: { x: 74, y: 80 },
      },
    ],
  },
  "wall-panels": {
    title: "Interactive Feature Wall Setup — Tap any dot to zoom & view product",
    desktopImage: "/images/categories/wall-panels/wall-panels-showcase-desktop.webp",
    mobileImage: "/images/categories/wall-panels/wall-panels-showcase-mobile.webp",
    hotspots: [
      {
        id: "wp-oak",
        productId: "wp-oak-fluted-louver",
        label: "Natural Oak Fluted WPC Louvers",
        shortTag: "Oak Louvers",
        desktop: { x: 18, y: 42 },
        mobile: { x: 25, y: 30 },
      },
      {
        id: "wp-charcoal",
        productId: "wp-charcoal-acoustic-slat",
        label: "Charcoal Acoustic Slat Panel",
        shortTag: "Acoustic Slat",
        desktop: { x: 42, y: 42 },
        mobile: { x: 25, y: 70 },
      },
      {
        id: "wp-travertine",
        productId: "wp-travertine-uv-marble",
        label: "Travertine UV Wall Cladding",
        shortTag: "UV Travertine",
        desktop: { x: 66, y: 42 },
        mobile: { x: 75, y: 30 },
      },
      {
        id: "wp-3d",
        productId: "wp-geometric-3d-textured",
        label: "Geometric 3D Architectural Panel",
        shortTag: "3D Panel",
        desktop: { x: 86, y: 44 },
        mobile: { x: 75, y: 70 },
      },
    ],
  },
  plywood: {
    title: "Interactive Plywood Material Gallery — Tap any dot to zoom & view product",
    desktopImage: "/images/categories/plywood/plywood-showcase-desktop.webp",
    mobileImage: "/images/categories/plywood/plywood-showcase-mobile.webp",
    hotspots: [
      {
        id: "ply-arch",
        productId: "ply-architect-calibrated",
        label: "Architect Calibrated Gurjan Ply",
        shortTag: "Calibrated Ply",
        desktop: { x: 20, y: 72 },
        mobile: { x: 25, y: 28 },
      },
      {
        id: "ply-marine",
        productId: "ply-marine-bwp-710",
        label: "Club Marine BWP IS 710 Ply",
        shortTag: "Marine BWP",
        desktop: { x: 40, y: 45 },
        mobile: { x: 75, y: 28 },
      },
      {
        id: "ply-flexi",
        productId: "ply-flexi-curved-veneer",
        label: "Signature Flexi-Bend Ply",
        shortTag: "Flexi Ply",
        desktop: { x: 64, y: 56 },
        mobile: { x: 28, y: 72 },
      },
      {
        id: "ply-bb",
        productId: "ply-classic-blockboard-fr",
        label: "Classic Pinewood Blockboard",
        shortTag: "Blockboard",
        desktop: { x: 87, y: 66 },
        mobile: { x: 75, y: 72 },
      },
    ],
  },
  "wpc-pvc": {
    title: "Interactive WPC & PVC Waterproof Suite — Tap any dot to zoom & view product",
    desktopImage: "/images/categories/wpc-pvc/wpc-pvc-showcase-desktop.webp",
    mobileImage: "/images/categories/wpc-pvc/wpc-pvc-showcase-mobile.webp",
    hotspots: [
      {
        id: "wpc-door",
        productId: "wpc-door-frame-chaukhat",
        label: "Solid WPC Door & Chaukhat",
        shortTag: "WPC Door Frame",
        desktop: { x: 19, y: 52 },
        mobile: { x: 38, y: 28 },
      },
      {
        id: "pvc-vanity",
        productId: "pvc-foam-board-18",
        label: "18 mm PVC Foam Board Vanity",
        shortTag: "PVC Foam Board",
        desktop: { x: 52, y: 70 },
        mobile: { x: 14, y: 91 },
      },
      {
        id: "wpc-cladding",
        productId: "wpc-exterior-cladding",
        label: "WPC Exterior Cladding Louvers",
        shortTag: "WPC Cladding",
        desktop: { x: 80, y: 45 },
        mobile: { x: 60, y: 72 },
      },
    ],
  },
  floorings: {
    title: "Interactive Flooring Zones — Tap any dot to zoom & view product",
    desktopImage: "/images/categories/floorings/floorings-showcase-desktop.webp",
    mobileImage: "/images/categories/floorings/floorings-showcase-mobile.webp",
    hotspots: [
      {
        id: "flr-oak",
        productId: "flr-oak-ac4-laminate",
        label: "European Oak AC4 Laminate",
        shortTag: "AC4 Oak",
        desktop: { x: 16, y: 70 },
        mobile: { x: 32, y: 38 },
      },
      {
        id: "flr-herring",
        productId: "flr-herringbone-engineered",
        label: "Herringbone Engineered Wood",
        shortTag: "Herringbone",
        desktop: { x: 35, y: 74 },
        mobile: { x: 76, y: 40 },
      },
      {
        id: "flr-spc",
        productId: "flr-spc-stone-core",
        label: "Limestone Waterproof SPC Plank",
        shortTag: "SPC Plank",
        desktop: { x: 63, y: 72 },
        mobile: { x: 26, y: 88 },
      },
      {
        id: "flr-deck",
        productId: "flr-outdoor-wpc-decking",
        label: "Outdoor WPC Terrace Decking",
        shortTag: "WPC Decking",
        desktop: { x: 88, y: 70 },
        mobile: { x: 72, y: 86 },
      },
    ],
  },
  laminates: {
    title: "Interactive Laminate Finishes — Tap any dot to zoom & view product",
    desktopImage: "/images/categories/laminates/laminates-showcase-desktop.webp",
    mobileImage: "/images/categories/laminates/laminates-showcase-mobile.webp",
    hotspots: [
      {
        id: "lam-matte",
        productId: "lam-anti-fingerprint-matte",
        label: "Anti-Fingerprint Matte Laminate",
        shortTag: "Super Matte",
        desktop: { x: 16, y: 52 },
        mobile: { x: 32, y: 28 },
      },
      {
        id: "lam-walnut",
        productId: "lam-fluted-walnut-textured",
        label: "Fluted Walnut Textured Laminate",
        shortTag: "Fluted Walnut",
        desktop: { x: 38, y: 52 },
        mobile: { x: 76, y: 28 },
      },
      {
        id: "lam-bronze",
        productId: "lam-brushed-metallic-bronze",
        label: "Brushed Champagne Metallic",
        shortTag: "Metallic",
        desktop: { x: 60, y: 36 },
        mobile: { x: 20, y: 64 },
      },
      {
        id: "lam-gloss",
        productId: "lam-high-gloss-ivory",
        label: "Mirror High-Gloss Ivory",
        shortTag: "High Gloss",
        desktop: { x: 84, y: 52 },
        mobile: { x: 68, y: 78 },
      },
    ],
  },
};
