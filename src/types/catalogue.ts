export type CategorySlug =
  | "plywood"
  | "hardware"
  | "wall-panels"
  | "wpc-pvc"
  | "floorings"
  | "laminates"
  | "kitchen-accessories"
  | "door-fittings";

export type Category = {
  id: string;
  name: string;
  slug: CategorySlug;
  description: string;
  longDescription?: string;
  image: string;
  imageAlt: string;
  imageIsPlaceholder?: boolean;
  bannerImage?: string;
  subcategories: string[];
  subcategoriesStatus: "confirmed" | "pending-confirmation";
  detailFields: string[];
  ctaLabel: string;
  displayOrder: number;
  dataGapNote?: string;
  published: boolean;
};

export type ProductSpecification = {
  label: string;
  value: string;
  verificationNote?: string;
};

export type ProductVariant = {
  id: string;
  label: string;
  sku?: string;
  price?: number;
  brand?: string;
  dimensions?: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  categorySlug: CategorySlug;
  subcategory?: string;
  brandSlug?: string;
  shortDescription: string;
  description?: string;
  sku?: string;
  images: string[];
  sourceUrl?: string;
  imageAlt?: string;
  imageIsPlaceholder?: boolean;
  specifications?: ProductSpecification[];
  variants?: ProductVariant[];
  features?: string[];
  finishes?: string[];
  downloads?: {
    title: string;
    url: string;
  }[];
  relatedProductSlugs?: string[];
  featured?: boolean;
  verificationStatus: "supplied-pending-confirmation" | "verified";
  verificationNote?: string;
  published: boolean;
};

export type Brand = {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  logoIsPlaceholder?: boolean;
  description: string;
  officialWebsite?: string;
  categories: CategorySlug[];
  categoryLabels: string[];
  verificationStatus: "supplied-pending-confirmation" | "verified";
  verificationNote?: string;
  published: boolean;
};

export type NavLink = {
  label: string;
  href: string;
  hasDropdown?: boolean;
};

export type EnquiryType = "product-enquiry" | "quote-request" | "general-contact";

export type EnquirySubmissionPayload = {
  enquiryType: EnquiryType;
  fullName: string;
  mobileNumber: string;
  email?: string;
  companyName?: string;
  subject?: string;
  category?: string;
  productName?: string;
  productId?: string;
  productSlug?: string;
  brand?: string;
  quantity?: string;
  message: string;
  attachmentName?: string;
  consent?: boolean;
  sourcePage: string;
  submittedAt: string;
};

export type EnquirySubmissionResponse = {
  ok: boolean;
  mode: "live" | "unconfigured-preview";
  message: string;
  referenceId?: string;
};
