"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Minus, Plus, X } from "lucide-react";
import { categories } from "@/data/categories";
import { contactConfig, getWhatsAppUrl } from "@/config/contact";
import styles from "./NavigationOverlay.module.css";

type NavigationOverlayProps = {
  variant: "products" | "mobile";
  onClose: () => void;
};

const featuredCards = [
  { href: "/products/plywood", label: "Built on quality", image: "/images/craftsmanship/plywood-edges.webp", className: "materialCard" },
  { href: "/products", label: "Materials for your space.", image: "/images/categories/laminates/laminates-cover.jpg", className: "collectionCard" },
  { href: "/products/kitchen-accessories", label: "Considered kitchens", image: "/images/hero/kitchen-desktop.webp", className: "kitchenCard" },
] as const;

export function NavigationOverlay({ variant, onClose }: NavigationOverlayProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [productsExpanded, setProductsExpanded] = useState(false);
  const isProducts = variant === "products";
  const [closing, setClosing] = useState(false);
  const requestClose = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) onClose();
    else setClosing(true);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const triggerRect = variant === "mobile"
      ? document.getElementById("mobile-navigation-trigger")?.getBoundingClientRect()
      : undefined;
    dialog.showModal();
    if (triggerRect) {
      const bounds = dialog.getBoundingClientRect();
      const x = triggerRect.left + triggerRect.width / 2 - bounds.left;
      const y = triggerRect.top + triggerRect.height / 2 - bounds.top;
      const radius = Math.hypot(
        Math.max(Math.abs(x), Math.abs(bounds.width - x)),
        Math.max(Math.abs(y), Math.abs(bounds.height - y)),
      );
      dialog.style.setProperty("--menu-origin-x", `${x}px`);
      dialog.style.setProperty("--menu-origin-y", `${y}px`);
      dialog.style.setProperty("--menu-reveal-radius", `${Math.ceil(radius) + 2}px`);
    }
    document.body.style.overflow = "hidden";
    const breakpoint = window.matchMedia("(min-width: 1024px)");
    const handleBreakpoint = () => onClose();
    breakpoint.addEventListener("change", handleBreakpoint);
    return () => {
      breakpoint.removeEventListener("change", handleBreakpoint);
      document.body.style.overflow = previousOverflow;
      dialog.close();
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [onClose, variant]);

  const categoryLinks = categories.filter((category) => category.published).map((category) => (
    <li key={category.slug}>
      <Link
        href={`/products/${category.slug}`}
        onClick={onClose}
        aria-current={pathname === `/products/${category.slug}` ? "page" : undefined}
        className={styles.categoryLink}
      >
        {category.name}<ArrowUpRight aria-hidden="true" size={20} />
      </Link>
    </li>
  ));

  return (
    <dialog
      ref={dialogRef}
      id={isProducts ? "products-navigation" : "mobile-navigation"}
      className={styles.dialog}
      data-variant={variant}
      data-closing={closing}
      data-expanded={!isProducts && productsExpanded}
      onAnimationEnd={(event) => { if (event.target === event.currentTarget && !event.pseudoElement && closing) onClose(); }}
      data-lenis-prevent
      aria-label={isProducts ? "Explore our products" : "Main navigation"}
      onCancel={(event) => { event.preventDefault(); requestClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) requestClose(); }}
    >
      <div className={styles.panel}>
        <div className={styles.topBar}>
          <Link href="/" onClick={onClose} aria-label="Wakefield — Home">
            <Image src="/logos/wakefield-logo.png" alt="Wakefield" width={1660} height={510} className={styles.logo} />
          </Link>
          <span className={styles.topNote}>Materials that shape better spaces.</span>
          <button type="button" onClick={requestClose} aria-label="Close navigation menu" className={styles.closeButton} autoFocus>
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.cards}>
            {featuredCards.map((card) => (
              <Link key={card.href} href={card.href} onClick={onClose} className={`${styles.card} ${styles[card.className]}`}>
                <Image src={card.image} alt="" fill unoptimized sizes="(min-width: 1024px) 30vw, 47vw" className={styles.cardImage} />
                <span className={styles.cardLabel}>{card.label}<ArrowUpRight size={16} aria-hidden="true" /></span>
                {card.className === "collectionCard" && <span className={styles.cardFootnote}>Explore the collection <ArrowUpRight size={15} aria-hidden="true" /></span>}
              </Link>
            ))}
          </div>

          <div className={styles.linkColumn}>
            <div className={styles.rings} aria-hidden="true" />
            <nav aria-label={isProducts ? "Product categories" : "Mobile primary navigation"} className={styles.navigation}>
              <p className={styles.eyebrow}>{isProducts ? "Explore our materials" : "Find your inspiration"}</p>
              {isProducts ? (
                <>
                  <ul className={styles.categoryList}>{categoryLinks}</ul>
                  <Link href="/products" onClick={onClose} className={styles.allProducts}>View all products <ArrowUpRight size={17} aria-hidden="true" /></Link>
                </>
              ) : (
                <ul className={styles.mainLinks}>
                  <li><Link href="/about-us" onClick={onClose} aria-current={pathname === "/about-us" ? "page" : undefined}>Our story</Link></li>
                  <li>
                    <button type="button" onClick={() => setProductsExpanded(!productsExpanded)} aria-expanded={productsExpanded} aria-controls="mobile-product-categories">
                      {productsExpanded ? "Back to menu" : "Our products"} {productsExpanded ? <Minus size={20} aria-hidden="true" /> : <Plus size={20} aria-hidden="true" />}
                    </button>
                    <ul id="mobile-product-categories" hidden={!productsExpanded} className={styles.mobileCategories}>
                      <li><Link href="/products" onClick={onClose} className={styles.categoryLink}>All products <ArrowUpRight size={18} aria-hidden="true" /></Link></li>
                      {categoryLinks}
                    </ul>
                  </li>
                  <li><Link href="/brands" onClick={onClose} aria-current={pathname === "/brands" ? "page" : undefined}>Our brands</Link></li>
                  <li><Link href="/contact-us" onClick={onClose} aria-current={pathname === "/contact-us" ? "page" : undefined}>Visit our showroom</Link></li>
                  <li><Link href="/request-a-quote" onClick={onClose} aria-current={pathname === "/request-a-quote" ? "page" : undefined}>Request a quote <ArrowUpRight size={22} aria-hidden="true" /></Link></li>
                </ul>
              )}
            </nav>
            <div className={styles.footer}>
              <div>
                <p className={styles.eyebrow}>Follow along</p>
                <a href="https://www.instagram.com/wakefield.ply/" target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={13} aria-hidden="true" /></a>
                <a href="https://www.facebook.com/wakefieldcraft/" target="_blank" rel="noopener noreferrer">Facebook <ArrowUpRight size={13} aria-hidden="true" /></a>
              </div>
              <div>
                <p className={styles.eyebrow}>Let’s talk</p>
                <a href={contactConfig.phoneHref}>Call us <ArrowUpRight size={13} aria-hidden="true" /></a>
                <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={13} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
