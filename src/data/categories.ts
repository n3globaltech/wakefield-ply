import type { Category } from "@/types/catalogue";

export const categories: Category[] = [
  {
    id: "cat-plywood",
    name: "Plywood",
    slug: "plywood",
    description:
      "Plywood solutions for furniture, interior and construction applications. Explore available grades, thicknesses and product ranges.",
    longDescription:
      "Discover plywood solutions for furniture manufacturing, interior design and construction applications. Explore available product ranges and specifications to find suitable materials for your requirements.",
    image: "/images/categories/plywood/plywood-cover.jpg",
    imageAlt:
      "Illustrative placeholder visual of stacked calibrated hardwood plywood sheets showing layered core edges",
    imageIsPlaceholder: true,
    subcategories: [
      "Architect Ply",
      "Club & Signature Range",
      "Classic Range",
    ],
    subcategoriesStatus: "pending-confirmation",
    detailFields: [
      "Product name",
      "Product code/SKU",
      "Brand or product series",
      "Grade",
      "Applicable standard",
      "Thickness",
      "Sheet dimensions",
      "Core and face veneer details",
      "Bonding details",
      "Moisture-resistance properties",
      "Applications",
    ],
    ctaLabel: "Explore Plywood",
    displayOrder: 1,
    dataGapNote:
      "Grade, standard (IS 710 / IS 303), thickness (6 mm–19 mm), and sheet dimensions (2440 × 1220 mm) marked [CONFIRM] against official datasheets prior to publication.",
    published: true,
  },
  {
    id: "cat-hardware",
    name: "Hardware",
    slug: "hardware",
    description:
      "Furniture hardware, fittings and accessories designed to support functional and well-finished spaces.",
    longDescription:
      "Explore furniture hardware designed to improve functionality, convenience and the overall finish of modern furniture and interiors.",
    image: "/images/categories/hardware/hardware-cover.jpg",
    imageAlt:
      "Illustrative placeholder visual of contemporary matte anthracite drawer system and architectural hinges",
    imageIsPlaceholder: true,
    subcategories: [
      "Drawer Systems",
      "Drawer Slides",
      "Furniture Hinges",
      "Lift-Up Mechanisms",
      "Aluminium Profiles",
      "Wardrobe Sliding Systems",
      "Wardrobe Accessories",
      "Bed Fittings",
      "Connecting Fittings",
      "Desk Fittings",
      "Safes",
    ],
    subcategoriesStatus: "confirmed",
    detailFields: [
      "Product name",
      "Product code/SKU",
      "Brand",
      "Product series",
      "Available sizes",
      "Material and finish",
      "Load rating",
      "Installation information",
    ],
    ctaLabel: "Explore Hardware",
    displayOrder: 2,
    dataGapNote:
      "Ozone product-line mapping is based on the supplied catalogue; confirm current SKU availability and Wakefield's brand relationship before publication.",
    published: true,
  },
  {
    id: "cat-wall-panels",
    name: "Wall Panels",
    slug: "wall-panels",
    description:
      "Decorative wall panel options to bring texture and character to interior spaces.",
    longDescription:
      "Enhance interior spaces with decorative wall panel solutions. Explore available designs, textures and finishes for residential and commercial interiors.",
    image: "/images/categories/wall-panels/wall-panels-cover.jpg",
    imageAlt:
      "Illustrative placeholder visual of vertical fluted timber decorative wall panels in a modern interior",
    imageIsPlaceholder: true,
    subcategories: [
      "Decorative Wall Panels",
      "Interior Wall Panels",
      "Textured Panels",
    ],
    subcategoriesStatus: "pending-confirmation",
    detailFields: [
      "Product name",
      "Product code/SKU",
      "Brand",
      "Design or pattern",
      "Dimensions",
      "Thickness",
      "Material",
      "Finish",
      "Available colours",
      "Installation details",
    ],
    ctaLabel: "Explore Wall Panels",
    displayOrder: 3,
    dataGapNote:
      "Specific Wakefield wall panel SKUs and subcategories were not included in the supplied catalogue and await confirmation. Visitors can enquire directly for current showroom options.",
    published: true,
  },
  {
    id: "cat-wpc-pvc",
    name: "WPC & PVC",
    slug: "wpc-pvc",
    description:
      "WPC and PVC product options for suitable interior and construction applications.",
    longDescription:
      "Explore WPC and PVC product options for suitable interior and construction applications. Review available specifications to identify the right product for your requirements.",
    image: "/images/categories/wpc-pvc/wpc-pvc-cover.svg",
    imageAlt:
      "Illustrative placeholder visual of stacked matte WPC and PVC boards in warm neutral tones",
    imageIsPlaceholder: true,
    subcategories: [
      "WPC Boards",
      "PVC Boards",
      "WPC Sheets",
      "PVC Sheets",
    ],
    subcategoriesStatus: "pending-confirmation",
    detailFields: [
      "Product name",
      "Product code/SKU",
      "Brand",
      "Material type",
      "Dimensions",
      "Thickness",
      "Colour and finish",
      "Applications",
      "Technical details",
    ],
    ctaLabel: "Explore WPC & PVC",
    displayOrder: 4,
    dataGapNote:
      "Specific Wakefield WPC & PVC SKUs were not included in the supplied catalogue and await confirmation. Contact our showroom team for current sizes, densities and availability.",
    published: true,
  },
  {
    id: "cat-floorings",
    name: "Floorings",
    slug: "floorings",
    description:
      "Flooring products and finishes to complement different interior styles and requirements.",
    longDescription:
      "Discover flooring options that complement different interior styles and functional requirements. Explore available designs, finishes and product specifications.",
    image: "/images/categories/floorings/floorings-cover.svg",
    imageAlt:
      "Illustrative placeholder visual of wide-plank warm oak wooden flooring in a sunlit interior",
    imageIsPlaceholder: true,
    subcategories: [
      "Wooden Flooring",
      "Other Flooring Collections",
    ],
    subcategoriesStatus: "pending-confirmation",
    detailFields: [
      "Product name",
      "Product code/SKU",
      "Brand",
      "Collection",
      "Design and colour",
      "Surface finish",
      "Material",
      "Dimensions",
      "Installation method",
      "Maintenance information",
    ],
    ctaLabel: "Explore Floorings",
    displayOrder: 5,
    dataGapNote:
      "Specific flooring SKUs and technical specifications were not included in the supplied catalogue and await confirmation. Submit an enquiry for current flooring collections.",
    published: true,
  },
  {
    id: "cat-laminates",
    name: "Laminates",
    slug: "laminates",
    description:
      "Decorative laminate surfaces in available colours, patterns and textures for furniture and interiors.",
    longDescription:
      "Give furniture and interiors a distinctive finish with decorative laminate surfaces. Explore available colours, patterns and textures for different design preferences.",
    image: "/images/categories/laminates/laminates-cover.jpg",
    imageAlt:
      "Illustrative placeholder visual of architectural decorative laminate swatches in sage, stone and wood finishes",
    imageIsPlaceholder: true,
    subcategories: [
      "Decorative Laminates",
      "Textured Laminates",
      "Solid Colour Laminates",
    ],
    subcategoriesStatus: "pending-confirmation",
    detailFields: [
      "Product name/design code",
      "Brand",
      "Pattern and colour",
      "Texture",
      "Finish",
      "Sheet dimensions",
      "Thickness",
      "Application",
    ],
    ctaLabel: "Explore Laminates",
    displayOrder: 6,
    dataGapNote:
      "Specific laminate collections, brands and design codes were not included in the supplied catalogue and await confirmation. Enquire with Wakefield to view physical swatches and stock.",
    published: true,
  },
  {
    id: "cat-kitchen-accessories",
    name: "Kitchen Accessories",
    slug: "kitchen-accessories",
    description:
      "Kitchen storage systems, baskets, pull-outs and accessories for more functional kitchen spaces.",
    longDescription:
      "Make kitchen spaces more functional and organized with practical storage systems, pull-outs and accessories designed for modern kitchens.",
    image: "/images/categories/kitchen-accessories/kitchen-accessories-cover.jpg",
    imageAlt:
      "Illustrative placeholder visual of modern modular kitchen pull-out wire baskets inside wood cabinetry",
    imageIsPlaceholder: true,
    subcategories: [
      "Wire Baskets",
      "Tall Units",
      "Corner Units",
      "Pull-Out Systems",
      "Rolling Shutters",
      "Dish Racks",
      "Wicker Baskets",
      "Cutlery Trays",
      "Waste Bins",
      "Skirting and Legs",
    ],
    subcategoriesStatus: "confirmed",
    detailFields: [
      "Product name",
      "Product code/SKU",
      "Brand and series",
      "Cabinet compatibility",
      "Available dimensions",
      "Material and finish",
      "Storage capacity",
      "Installation details",
    ],
    ctaLabel: "Explore Kitchen Accessories",
    displayOrder: 7,
    dataGapNote:
      "Exact kitchen accessory models, dimensions, finishes and availability require verification against the current Wakefield & Ozone catalogue.",
    published: true,
  },
  {
    id: "cat-door-fittings",
    name: "Door Fittings",
    slug: "door-fittings",
    description:
      "Door locks, security products and fittings for residential and commercial requirements.",
    longDescription:
      "Explore door security and fitting solutions that combine convenience, functionality and modern design for residential and commercial spaces.",
    image: "/images/categories/door-fittings/door-fittings-cover.svg",
    imageAlt:
      "Illustrative placeholder visual of a matte-black digital smart door lock on a walnut timber door",
    imageIsPlaceholder: true,
    subcategories: [
      "Smart Door Locks",
      "Digital Door Locks",
      "Fingerprint Safes",
      "Video Door Phones",
      "Furniture Locks",
      "Mechanical Locks",
      "Tower Bolts",
    ],
    subcategoriesStatus: "confirmed",
    detailFields: [
      "Product name",
      "Product code/SKU",
      "Brand and series",
      "Lock type",
      "Supported door types",
      "Dimensions",
      "Finish",
      "Features",
      "Installation requirements",
    ],
    ctaLabel: "Explore Door Fittings",
    displayOrder: 8,
    dataGapNote:
      "Exact door fitting models, supported door thicknesses and warranty terms require verification prior to publication.",
    published: true,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug && c.published);
}
