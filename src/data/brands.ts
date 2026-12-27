import type { Brand } from "@/types/catalogue";

export const brands: Brand[] = [
  {
    id: "brand-ozone",
    name: "Ozone",
    slug: "ozone",
    logo: "https://nbcmain.sgp1.cdn.digitaloceanspaces.com/ozonelogo.webp",
    description:
      "Explore Ozone product ranges across furniture hardware, kitchen accessories, wardrobe systems, door locks and functional interior fittings.",
    categories: ["hardware", "kitchen-accessories", "door-fittings"],
    categoryLabels: [
      "Furniture Hardware",
      "Drawer Systems",
      "Hinges and Lift-Up Systems",
      "Wardrobe Accessories",
      "Kitchen Accessories",
      "Door Locks and Security Solutions",
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "[CONFIRM] Verify current Wakefield–Ozone brand association, official brand description, approved logo artwork and SKU availability before final launch.",
    published: true,
  },
  {
    id: "brand-black-and-white",
    name: "Black & White",
    slug: "black-and-white",
    logo: "/logos/brands/black-and-white-logo-black-v2.png",
    description:
      "Premium quality furniture hardware for considered interiors and everyday use.",
    categories: ["hardware", "kitchen-accessories", "door-fittings"],
    categoryLabels: ["Furniture Hardware", "Kitchen Accessories", "Door Fittings"],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Brand name and logo reference supplied by Wakefield. Confirm current association, approved artwork and available product range before publication.",
    published: true,
  },
  {
    id: "brand-dorset",
    name: "Dorset",
    slug: "dorset",
    logo: "/logos/brands/dorset-supplied.png",
    description:
      "Door hardware and access solutions designed to bring reliable function and a refined finish to every door.",
    categories: ["door-fittings", "hardware"],
    categoryLabels: ["Door Fittings", "Furniture Hardware"],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Brand name and logo reference supplied by Wakefield. Confirm current association, approved artwork and available product range before publication.",
    published: true,
  },
  {
    id: "brand-hettich",
    name: "Hettich",
    slug: "hettich",
    logo: "/logos/brands/hettich-official-1000x300.png",
    description:
      "Furniture fittings and architectural hardware for functional, thoughtfully detailed spaces.",
    categories: ["hardware", "kitchen-accessories"],
    categoryLabels: ["Furniture Hardware", "Kitchen Accessories"],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Brand name and logo reference supplied by Wakefield. Confirm current association, approved artwork and available product range before publication.",
    published: true,
  },
  {
    id: "brand-sleek",
    name: "Sleek",
    slug: "sleek",
    logo: "/logos/brands/sleek.webp",
    description:
      "Asian Paints Beautiful Homes Sleek — modular kitchens, wardrobes, and precision kitchen accessories.",
    categories: ["kitchen-accessories", "hardware"],
    categoryLabels: ["Modular Kitchens", "Wardrobes", "Kitchen Accessories"],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Brand name and logo reference supplied by Wakefield. Confirm current association, approved artwork and available product range before publication.",
    published: true,
  },
  {
    id: "brand-ebco",
    name: "Ebco",
    slug: "ebco",
    logo: "/logos/brands/ebco.webp",
    description:
      "Furniture fittings, architectural hardware, office furniture systems, and kitchen accessories engineered for everyday reliability.",
    categories: ["hardware", "kitchen-accessories"],
    categoryLabels: ["Furniture Hardware", "Kitchen Accessories"],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Brand name and logo reference supplied by Wakefield. Confirm current association, approved artwork and available product range before publication.",
    published: true,
  },
  {
    id: "brand-nicos",
    name: "Nicos",
    slug: "nicos",
    logo: "/logos/brands/nicos.webp",
    description:
      "The Ultimate Furniture Solutions — precision furniture fittings, hinges, channels, and architectural hardware.",
    categories: ["hardware", "kitchen-accessories"],
    categoryLabels: ["Furniture Hardware", "Kitchen Accessories"],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Brand name and logo reference supplied by Wakefield. Confirm current association, approved artwork and available product range before publication.",
    published: true,
  },
];

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug && b.published);
}
