"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart } from "lucide-react";
import { ProductBackButton } from "@/components/products/ProductBackButton";
import { ShoppingBagIcon } from "./ShoppingBagIcon";
import { motion, useReducedMotion } from "motion/react";
import { useCart } from "@/components/cart/CartProvider";
import { useFavourites } from "@/components/favourites/FavouritesProvider";
import { NavigationOverlay } from "./NavigationOverlay";
import styles from "./Header.module.css";

export function Header() {
  const pathname = usePathname();
  return <HeaderContent key={pathname} />;
}

function HeaderContent() {
  const pathname = usePathname();
  const isProduct = pathname.startsWith("/product/");
  const isHome = pathname === "/";
  const isAbout = pathname === "/about-us";
  const isCategoryShowcase = pathname === "/products" || pathname.startsWith("/products/");
  const isContactPage = pathname === "/contact-us";
  const shouldReduceMotion = useReducedMotion();
  const { items: cartItems } = useCart();
  const { favourites } = useFavourites();
  const [scrolled, setScrolled] = useState(false);
  const [aboutHeroVisible, setAboutHeroVisible] = useState(true);
  const [heroReady, setHeroReady] = useState(false);
  const [whyShowcaseVisible, setWhyShowcaseVisible] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeProducts = useCallback(() => setDropdownOpen(false), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    const handleHeroReady = () => setHeroReady(true);
    window.addEventListener("wakefield:hero-ready", handleHeroReady);
    return () => window.removeEventListener("wakefield:hero-ready", handleHeroReady);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      if (isAbout) {
        const aboutHero = document.querySelector<HTMLElement>("[data-about-hero]");
        setAboutHeroVisible(
          aboutHero ? aboutHero.getBoundingClientRect().bottom > 60 : window.scrollY < window.innerHeight - 60
        );
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isAbout]);

  useEffect(() => {
    if (!isHome) return;

    const showcase = document.querySelector<HTMLElement>("[data-why-showcase]");
    if (!showcase) return;

    let frame = 0;
    const updateNavbar = () => {
      const rect = showcase.getBoundingClientRect();
      setWhyShowcaseVisible(rect.top <= 30 && rect.bottom > 30);
    };
    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateNavbar();
      });
    };

    updateNavbar();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [isHome]);

  const isTransparentHeroBar =
    ((isHome && (!scrolled || whyShowcaseVisible)) ||
      (isAbout && aboutHeroVisible) ||
      (isCategoryShowcase && !scrolled));
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  const navLinkBase =
    "group relative inline-flex min-h-[40px] items-center text-[13px] font-medium tracking-[-0.01em] transition-colors";
  const underlineClass = `absolute bottom-1.5 left-0 right-0 h-[1px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
    isTransparentHeroBar ? "bg-pure-white" : "bg-wakefield-green"
  }`;

  return (
    <>
      <motion.header
        initial={
          isHome
            ? shouldReduceMotion ? false : { clipPath: "inset(100% 0 0 0)" }
            : shouldReduceMotion || isContactPage ? false : { y: -10, opacity: 0.001 }
        }
        animate={
          isHome
            ? { clipPath: heroReady || shouldReduceMotion ? "inset(0 0 0 0)" : "inset(100% 0 0 0)" }
            : { y: 0, opacity: 1 }
        }
        transition={
          isHome
            ? { duration: shouldReduceMotion ? 0 : 0.78, ease: [0.76, 0, 0.24, 1] }
            : { type: "spring", damping: 30, stiffness: 120, mass: 1 }
        }
        className={`${
          isHome || isAbout || isCategoryShowcase ? "fixed top-0 left-0 right-0" : "sticky top-0"
        } z-40 w-full border-0 transition-all duration-300 ease-out ${isHome && !heroReady ? "invisible" : "visible"} ${
          isTransparentHeroBar
            ? whyShowcaseVisible
              ? "h-[60px] border-transparent bg-transparent text-pure-white"
              : "h-[60px] border-transparent bg-transparent text-pure-white"
            : scrolled
              ? "h-[64px] border-border-stone bg-pure-white/95 text-ink backdrop-blur-md"
              : "h-[72px] border-border-stone/70 bg-warm-white text-ink"
        }`}
      >
        <div className="flex h-full w-full items-center justify-between gap-6 px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10">
          {isProduct && (
            <ProductBackButton fallbackHref="/products" mobileHeader />
          )}
          <Link
            href="/"
            aria-label="Wakefield Ply — Home"
            className={`${isProduct ? "hidden lg:inline-flex" : "inline-flex"} shrink-0 items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wakefield-green`}
          >
            {(!isHome || heroReady) && (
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
            )}
          </Link>

          {/* Center navigation, framed by the brand and utility links */}
          <nav
            aria-label="Main Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <Link
              href="/about-us"
              className={`${navLinkBase} ${styles.aboutLink} ${
                isTransparentHeroBar
                  ? "text-pure-white/90 hover:text-pure-white"
                  : pathname === "/about-us"
                    ? "text-wakefield-green"
                    : "text-ink hover:text-wakefield-green"
              }`}
            >
              <span className={styles.aboutLabel}>About</span>
              <span aria-hidden="true" className={styles.aboutUnderline} />
            </Link>
            <span aria-hidden="true" className="select-none">,</span>
            <div
              className="relative"
            >
              <div className="inline-flex items-center">
                <button
                  type="button"
                  id="products-navigation-trigger"
                  aria-expanded={dropdownOpen}
                  aria-haspopup="dialog"
                  aria-controls={dropdownOpen ? "products-navigation" : undefined}
                  onClick={() => setDropdownOpen(true)}
                  className={`${navLinkBase} ${
                    isTransparentHeroBar
                      ? "text-pure-white/90 hover:text-pure-white"
                      : pathname.startsWith("/products") ||
                          pathname.startsWith("/product/")
                        ? "text-wakefield-green"
                        : "text-ink hover:text-wakefield-green"
                  }`}
                >
                  <span>Products</span>
                  <span aria-hidden="true" className={underlineClass} />
                </button>
              </div>
            </div>

            <span aria-hidden="true" className="select-none">,</span>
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
          </nav>

          {/* Right-side utility links */}
          <div className="hidden items-center gap-3 justify-self-end lg:flex">
            {pathname === "/products" && <div id="catalogue-search-slot" />}
            <Link
              href="/favourites"
              aria-label={favourites.length ? `Favourites, ${favourites.length} items` : "Favourites"}
              title="Favourites"
              className={`relative inline-flex h-10 w-9 items-center justify-center transition-colors ${
                isTransparentHeroBar
                  ? "text-pure-white/90 hover:text-pure-white"
                  : "text-ink hover:text-wakefield-green"
              }`}
            >
              <Heart className="h-[17px] w-[17px]" aria-hidden="true" />
              {favourites.length > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-wakefield-green px-1 text-[9px] font-semibold text-white">
                  {favourites.length}
                </span>
              )}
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
              <ShoppingBagIcon />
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
              href="/favourites"
              aria-label={favourites.length ? `Favourites, ${favourites.length} items` : "Favourites"}
              className={`relative inline-flex h-10 w-9 items-center justify-center ${
                isTransparentHeroBar ? "text-pure-white" : "text-ink"
              }`}
            >
              <Heart className="h-[17px] w-[17px]" aria-hidden="true" />
              {favourites.length > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-wakefield-green px-1 text-[9px] font-semibold text-white">
                  {favourites.length}
                </span>
              )}
            </Link>
            <Link
              href="/cart"
              aria-label={cartCount ? `Shopping cart, ${cartCount} items` : "Shopping cart"}
              className={`relative inline-flex h-10 w-9 items-center justify-center ${
                isTransparentHeroBar ? "text-pure-white" : "text-ink"
              }`}
            >
              <ShoppingBagIcon />
              {cartCount > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-wakefield-green px-1 text-[9px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              id="mobile-navigation-trigger"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-haspopup="dialog"
              aria-controls={mobileOpen ? "mobile-navigation" : undefined}
              aria-expanded={mobileOpen}
              className={`inline-flex h-11 w-11 items-center justify-center bg-transparent transition-colors ${
                isTransparentHeroBar
                  ? "text-pure-white"
                  : "text-ink"
              }`}
            >
              <span aria-hidden="true" className="flex w-[22px] flex-col items-end gap-[6px]">
                <span className="h-[2px] w-[22px] bg-current" />
                <span className="h-[2px] w-[15px] bg-current" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {dropdownOpen && <NavigationOverlay variant="products" onClose={closeProducts} />}
      {mobileOpen && <NavigationOverlay variant="mobile" onClose={closeMobile} />}
    </>
  );
}
