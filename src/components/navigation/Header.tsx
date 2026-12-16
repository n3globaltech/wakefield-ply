"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/Container";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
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

  const openDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 450);
  };

  const isTransparentHeroBar = isHome && !scrolled;

  const navLinkBase =
    "group relative inline-flex min-h-[40px] items-center text-[13px] font-medium tracking-[-0.01em] transition-colors";
  const underlineClass = `absolute bottom-1.5 left-0 right-0 h-[1px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
    isTransparentHeroBar ? "bg-pure-white" : "bg-wakefield-green"
  }`;

  return (
    <>
      <motion.header
        initial={shouldReduceMotion ? false : { y: -10, opacity: 0.001 }}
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
            ? "h-[60px] border-pure-white/15 bg-gradient-to-b from-ink/50 via-ink/20 to-transparent text-pure-white"
            : scrolled
              ? "h-[64px] border-border-stone bg-pure-white/95 text-ink backdrop-blur-md"
              : "h-[72px] border-border-stone/70 bg-warm-white text-ink"
        }`}
      >
        <Container className="flex h-full items-center justify-between gap-6">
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
              onMouseEnter={openDropdown}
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

          </nav>

          {/* Right-side utility links */}
          <div className="hidden items-center gap-2 lg:flex">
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

          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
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
        </Container>
      </motion.header>

      <AnimatePresence>
        {dropdownOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleCloseDropdown}
            role="dialog"
            aria-label="Product categories"
            className="fixed inset-x-0 top-[60px] z-30 bottom-0 overflow-y-auto border-t border-border-stone bg-warm-white text-ink shadow-xl"
          >
            <Container className="py-12 sm:py-16 lg:py-14">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-5 border-b border-ink/20 pb-6">
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted">
                    Browse by category
                  </p>
                  <h2 className="mt-2 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
                    Products
                  </h2>
                </div>
                <Link
                  href="/products"
                  onClick={() => setDropdownOpen(false)}
                  className="group inline-flex min-h-11 items-center gap-2 border-b border-wakefield-green/50 text-[15px] font-medium text-wakefield-green"
                >
                  All Products
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>
              </div>

              <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
                {categories.map((category, index) => {
                  const catHref = `/products/${category.slug}`;
                  const isCatActive = pathname === catHref;
                  return (
                    <li key={category.slug}>
                      <Link
                        href={catHref}
                        onClick={() => setDropdownOpen(false)}
                        className={`group flex min-h-[150px] flex-col border-t border-ink/30 py-5 transition-colors hover:text-wakefield-green ${
                          isCatActive ? "text-wakefield-green" : "text-ink"
                        }`}
                      >
                        <span className="mb-5 text-[11px] tracking-[0.08em] text-muted">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="flex items-center justify-between gap-3 text-[21px] font-medium tracking-[-0.03em] sm:text-[23px]">
                          {category.name}
                          <ArrowUpRight className="h-4 w-4 shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" aria-hidden="true" />
                        </span>
                        <span className="mt-2 max-w-[28ch] text-[13px] leading-relaxed text-muted">
                          {category.description}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Container>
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
