import type { Product } from "@/types/catalogue";

/** Wakefield catalogue entries currently published from the supplied Ozone data. */
export const ozoneFingerprintProducts: Product[] = [
  {
    id: "oz-fdl-01-life-nxt",
    slug: "ozone-fdl-01-life-nxt-smart-lock",
    name: "Ozone Life Nxt Smart Bluetooth Lock",
    categorySlug: "door-fittings",
    subcategory: "Digital Door Locks",
    brandSlug: "ozone",
    shortDescription:
      "Bluetooth smart lock for wooden and metal doors with fingerprint, password, RFID card and OzoLife app access.",
    description:
      "Main door lock with smooth, convenient access for wooden and metal doors. Available in Grey and Rose Gold.",
    sku: "OZ-FDL-01 Life Nxt",
    images: [
      "/images/products/ozone/ozone-life-nxt-rose-gold-cutout.png",
      "/images/products/ozone/ozone-life-nxt-grey-cutout.png",
      "/images/products/ozone/ozone-life-nxt-installed-door.webp",
    ],
    imageAlt: "Ozone Life Nxt Bluetooth smart lock in Rose Gold, Grey and installed on a door",
    features: ["Bluetooth OzoLife app", "Fingerprint", "Password", "RFID card"],
    finishes: ["Rose Gold", "Grey"],
    specifications: [
      { label: "Brand", value: "Ozone" },
      { label: "Product code", value: "OZ-FDL-01 Life Nxt" },
      { label: "Colours", value: "Grey, Rose Gold" },
      { label: "Connection", value: "Bluetooth" },
      { label: "Door thickness", value: "35–80 mm" },
      { label: "Installation", value: "Free installation" },
      { label: "Warranty", value: "2 years" },
    ],
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Details are from the supplied product information. Confirm availability, installation coverage and warranty terms with the showroom.",
    featured: true,
    published: true,
  },
  {
    id: "oz-iris-11-life-plus-std-rg",
    slug: "ozone-iris-11-life-plus-std-rg",
    name: "IRIS 3D Face & Palm Recognition Smart Lock",
    categorySlug: "door-fittings",
    subcategory: "Digital Door Locks",
    brandSlug: "ozone",
    shortDescription:
      "Wi-Fi smart lock for wooden and metal doors with 3D face and palm recognition, app, fingerprint, password and RFID access.",
    description:
      "Ozone IRIS smart door lock with six access modes, designed for wooden and metal doors 45–120 mm thick. Includes free installation and a 3-year warranty as listed in the supplied product details.",
    sku: "OZ-IRIS-11-LIFE-PLUS STD RG",
    images: [
      "/images/products/ozone/iris-lock-product-cutout-v2.png",
      "/images/products/ozone/iris-lock-installed-door-v2.webp",
    ],
    imageAlt: "Ozone IRIS smart door lock in rose gold, front and back views",
    finishes: ["Rose Gold"],
    features: [
      "3D face recognition",
      "Palm recognition",
      "Wi-Fi mobile app",
      "Fingerprint",
      "Password",
      "RFID card",
      "Emergency key",
    ],
    specifications: [
      { label: "Brand", value: "Ozone" },
      { label: "Product code", value: "OZ-IRIS-11-LIFE-PLUS STD RG" },
      { label: "Colour", value: "Rose Gold" },
      { label: "Connection", value: "Wi-Fi" },
      { label: "Door thickness", value: "45–120 mm" },
      { label: "Installation", value: "Free installation" },
      { label: "Warranty", value: "3 years" },
    ],
    sourceUrl: "https://www.ozokart.com/products/ozone-iris-3d-facial-and-palm-recognition-lock-7-way-unlocking-door-thickness-45-120mmoz-iris-11-life-plus-std-rg",
    verificationStatus: "supplied-pending-confirmation",
    verificationNote:
      "Details are from the supplied Ozone listing. Confirm Wakefield availability, price, installation coverage and warranty terms with the showroom.",
    featured: true,
    published: true,
  },
];
