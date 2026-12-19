"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Heart, Menu, ShoppingCart } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import { useCart } from "@/components/cart/CartProvider";
import { MobileNavigation } from "./MobileNavigation";

type MegaMenuType = "products" | "brands";
type MegaMenuItem = {
  slug: string;
  name: string;
  href: string;
  image: string;
  imageAlt: string;
};

const productMenuItems: MegaMenuItem[] = categories.map((category) => ({
  slug: category.slug,
  name: category.name,
  href: `/products/${category.slug}`,
  image: category.image,
  imageAlt: category.imageAlt,
}));

const brandImageCategory: Record<string, string> = {
  ozone: "hardware",
  "black-and-white": "door-fittings",
  dorset: "door-fittings",
  hettich: "kitchen-accessories",
};

const brandMenuItems: MegaMenuItem[] = brands.map((brand) => {
  const category = categories.find(
    (item) => item.slug === (brandImageCategory[brand.slug] ?? brand.categories[0]),
  ) ?? categories[0];

  return {
    slug: brand.slug,
    name: brand.name,
    href: `/brands/${brand.slug}`,
    image: category.image,
    imageAlt: `${brand.name} products in ${category.name.toLowerCase()}`,
  };
});

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isContactPage = pathname === "/contact-us";
  const shouldReduceMotion = useReducedMotion();
  const { items: cartItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [whyShowcaseVisible, setWhyShowcaseVisible] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownType, setDropdownType] = useState<MegaMenuType>("products");
  const [activeMenuSlug, setActiveMenuSlug] = useState(productMenuItems[0]?.slug ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setWhyShowcaseVisible(false);
      return;
    }

    const showcase = document.querySelector<HTMLElement>("[data-why-showcase]");
    if (!showcase) return;

    const observer = new IntersectionObserver(
      ([entry]) => setWhyShowcaseVisible(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(showcase);
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const openDropdown = (type: MegaMenuType = dropdownType) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    if (type !== dropdownType) {
      const items = type === "products" ? productMenuItems : brandMenuItems;
      setActiveMenuSlug(items[0]?.slug ?? "");
      setDropdownType(type);
    }
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 450);
  };

  const isTransparentHeroBar =
    isHome && !dropdownOpen && (!scrolled || whyShowcaseVisible);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  const menuItems = dropdownType === "products" ? productMenuItems : brandMenuItems;
  const activeMenuIndex = Math.max(
    0,
    menuItems.findIndex((item) => item.slug === activeMenuSlug),
  );
  const previewItems = [
    menuItems[activeMenuIndex],
    menuItems[(activeMenuIndex + 1) % menuItems.length],
  ].filter(Boolean);

  const navLinkBase =
    "group relative inline-flex min-h-[40px] items-center text-[13px] font-medium tracking-[-0.01em] transition-colors";
  const underlineClass = `absolute bottom-1.5 left-0 right-0 h-[1px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
    isTransparentHeroBar ? "bg-pure-white" : "bg-wakefield-green"
  }`;

  return (
    <>
      <motion.header
        initial={shouldReduceMotion || isContactPage ? false : { y: -10, opacity: 0.001 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 120,
          mass: 1,
          delay: isHome ? 0.15 : 0,
        }}
        className={`${
          isHome ? "fixed top-0 left-0 right-0" : "sticky top-0"
        } z-40 w-full border-b transition-all duration-300 ease-out ${
          isTransparentHeroBar
            ? whyShowcaseVisible
              ? "h-[60px] border-transparent bg-transparent text-pure-white"
              : "h-[60px] border-pure-white/15 bg-gradient-to-b from-ink/50 via-ink/20 to-transparent text-pure-white"
            : dropdownOpen
              ? scrolled
                ? "h-[64px] border-border-stone bg-pure-white text-ink"
                : "h-[72px] border-border-stone bg-pure-white text-ink"
              : scrolled
              ? "h-[64px] border-border-stone bg-pure-white/95 text-ink backdrop-blur-md"
              : "h-[72px] border-border-stone/70 bg-warm-white text-ink"
        }`}
      >
        <div className="flex h-full w-full items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
          {/* Left: Wakefield Logo */}
          <Link
            href="/"
            aria-label="Wakefield Ply — Home"
            className="inline-flex shrink-0 items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wakefield-green"
          >
            <Image
              src={
                isTransparentHeroBar
                  ? "/logos/wakefield-logo-light.png"
                  : "/logos/wakefield-logo.png"
              }
              alt="Wakefield Ply"
              width={1660}
              height={510}
              preload
              className="h-auto w-[116px] transition-all duration-200 sm:w-[132px]"
            />
          </Link>

          {/* Center navigation, framed by the brand and utility links */}
          <nav
            aria-label="Main Navigation"
            className="hidden items-center gap-2 lg:flex"
          >
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => openDropdown("products")}
              onMouseLeave={scheduleCloseDropdown}
            >
              <div className="inline-flex items-center">
                <Link
                  href="/products"
                  className={`${navLinkBase} ${
                    isTransparentHeroBar
                      ? "text-pure-white/90 hover:text-pure-white"
                      : pathname.startsWith("/products") ||
                          pathname.startsWith("/product/")
                        ? "text-wakefield-green"
                        : "text-ink hover:text-wakefield-green"
                  }`}
                >
                  <span>Products,</span>
                  <span aria-hidden="true" className={underlineClass} />
                </Link>
              </div>
            </div>

            <div
              onMouseEnter={() => openDropdown("brands")}
              onMouseLeave={scheduleCloseDropdown}
            >
              <Link
                href="/brands"
                className={`${navLinkBase} ${
                  isTransparentHeroBar
                    ? "text-pure-white/90 hover:text-pure-white"
                    : pathname.startsWith("/brands")
                      ? "text-wakefield-green"
                      : "text-ink hover:text-wakefield-green"
                }`}
              >
                <span>Our Brands</span>
                <span aria-hidden="true" className={underlineClass} />
              </Link>
            </div>

          </nav>

          {/* Right-side utility links */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/about-us"
              className={`${navLinkBase} ${
                isTransparentHeroBar
                  ? "text-pure-white/90 hover:text-pure-white"
                  : pathname === "/about-us"
                    ? "text-wakefield-green"
                    : "text-ink hover:text-wakefield-green"
              }`}
            >
              <span>About,</span>
              <span aria-hidden="true" className={underlineClass} />
            </Link>
            <Link
              href="/contact-us"
              className={`${navLinkBase} ${
                isTransparentHeroBar
                  ? "text-pure-white/90 hover:text-pure-white"
                  : pathname === "/contact-us"
                    ? "text-wakefield-green"
                    : "text-ink hover:text-wakefield-green"
              }`}
            >
              <span>Contact</span>
              <span aria-hidden="true" className={underlineClass} />
            </Link>
            <span aria-hidden="true" className="mx-1 h-5 w-px bg-current/15" />
            <Link
              href="/products"
              aria-label="Browse products"
              title="Browse products"
              className={`inline-flex h-10 w-9 items-center justify-center transition-colors ${
                isTransparentHeroBar
                  ? "text-pure-white/90 hover:text-pure-white"
                  : "text-ink hover:text-wakefield-green"
              }`}
            >
              <Heart className="h-[17px] w-[17px]" aria-hidden="true" />
            </Link>
            <Link
              href="/cart"
              aria-label={cartCount ? `Shopping cart, ${cartCount} items` : "Shopping cart"}
              title="Shopping cart"
              className={`relative inline-flex h-10 w-9 items-center justify-center transition-colors ${
                isTransparentHeroBar
                  ? "text-pure-white/90 hover:text-pure-white"
                  : "text-ink hover:text-wakefield-green"
              }`}
            >
              <ShoppingCart className="h-[17px] w-[17px]" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-wakefield-green px-1 text-[9px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <Link
              href="/products"
              aria-label="Browse products"
              className={`inline-flex h-10 w-9 items-center justify-center ${
                isTransparentHeroBar ? "text-pure-white" : "text-ink"
              }`}
            >
              <Heart className="h-[17px] w-[17px]" aria-hidden="true" />
            </Link>
            <Link
              href="/cart"
              aria-label={cartCount ? `Shopping cart, ${cartCount} items` : "Shopping cart"}
              className={`relative inline-flex h-10 w-9 items-center justify-center ${
                isTransparentHeroBar ? "text-pure-white" : "text-ink"
              }`}
            >
              <ShoppingCart className="h-[17px] w-[17px]" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-wakefield-green px-1 text-[9px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-[3px] border transition-colors ${
                isTransparentHeroBar
                  ? "border-pure-white/35 bg-ink/30 text-pure-white backdrop-blur-xs"
                  : "border-border-stone bg-pure-white text-ink hover:border-wakefield-green"
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {dropdownOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => openDropdown(dropdownType)}
            onMouseLeave={scheduleCloseDropdown}
            role="dialog"
            aria-label={dropdownType === "products" ? "Product categories" : "Our brands"}
            className={`fixed inset-x-0 z-30 bottom-0 overflow-y-auto border-t border-border-stone bg-warm-white text-ink shadow-xl ${
              isHome ? (scrolled ? "top-[64px]" : "top-[72px]") : scrolled ? "top-[64px]" : "top-[72px]"
            }`}
          >
            <div className="grid min-h-full w-full grid-cols-1 gap-10 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-14">
              <div className="flex flex-col items-start lg:col-span-4">
                <ul className="w-full space-y-1">
                {menuItems.map((item) => {
                  const isItemActive = pathname === item.href;
                  return (
                    <li key={item.slug}>
                      <Link
                        href={item.href}
                        onClick={() => setDropdownOpen(false)}
                        onMouseEnter={() => setActiveMenuSlug(item.slug)}
                        onFocus={() => setActiveMenuSlug(item.slug)}
                        aria-current={isItemActive ? "page" : undefined}
                        className={`group flex min-h-9 w-full items-center justify-between border-l-2 py-1 pl-3 text-[15px] tracking-[-0.02em] transition-colors sm:text-[16px] ${
                          activeMenuSlug === item.slug || isItemActive
                            ? "border-wakefield-green text-wakefield-green"
                            : "border-transparent text-ink hover:text-wakefield-green"
                        }`}
                      >
                        <span>{item.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
                </ul>
                <Link
                  href={dropdownType === "products" ? "/products" : "/brands"}
                  onClick={() => setDropdownOpen(false)}
                  className="group mt-7 inline-flex min-h-10 items-center gap-2 border-b border-ink/40 text-[14px] font-medium text-ink transition-colors hover:border-wakefield-green hover:text-wakefield-green"
                >
                  {dropdownType === "products" ? "Explore all products" : "Explore all brands"}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-8">
                {previewItems.map((item) => (
                  <Link
                    key={item.slug}
                    href={item.href}
                    onClick={() => setDropdownOpen(false)}
                    onMouseEnter={() => setActiveMenuSlug(item.slug)}
                    className="group block min-w-0"
                  >
                    <motion.div
                      key={`image-${dropdownType}-${item.slug}`}
                      initial={shouldReduceMotion ? false : { opacity: 0.6, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="relative aspect-[0.82/1] overflow-hidden bg-soft-stone"
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 31vw, 45vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                    </motion.div>
                    <span className="mt-3 flex items-center justify-between gap-2 text-[13px] sm:text-[14px]">
                      <span>{item.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
