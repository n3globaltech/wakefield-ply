import type { NavLink } from "@/types/catalogue";

export const mainNavLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Products", href: "/products", hasDropdown: true },
  { label: "Our Brands", href: "/brands" },
  { label: "Contact Us", href: "/contact-us" },
];

export const primaryNavCta = {
  label: "Request a Quote",
  href: "/request-a-quote",
};

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];
