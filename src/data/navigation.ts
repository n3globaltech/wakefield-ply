import type { NavLink } from "@/types/catalogue";

export const mainNavLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Products", href: "/products", hasDropdown: true },
  { label: "Contact", href: "/contact-us" },
];

export const primaryNavCta = {
  label: "Request a Quote",
  href: "/request-a-quote",
};

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];
