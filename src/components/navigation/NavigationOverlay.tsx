"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { animate, cubicBezier } from "motion/react";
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

const collectionArt = {
  kitchen: { label: "Shape your space", image: "/images/navigation/oak-kitchen.webp" },
  home: { label: "build your home", image: "/images/navigation/timber-home.webp" },
} as const;

const featuredCards = [
  { href: "/products/plywood", label: "Explore plywood", image: "/images/navigation/plywood-stack.webp", className: "materialCard" },
  { href: "/products", ...collectionArt.kitchen, className: "collectionCard" },
  { href: "/products/kitchen-accessories", label: "Considered kitchens", image: "/images/hero/kitchen-desktop.webp", className: "kitchenCard" },
] as const;

export function NavigationOverlay({ variant, onClose }: NavigationOverlayProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [productsExpanded, setProductsExpanded] = useState(false);
  const isProducts = variant === "products";
  const closeRef = useRef<() => void>(onClose);
  const requestClose = () => closeRef.current();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const trigger = document.getElementById(dialog.id + "-trigger");
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    const stopAnimation = animateMenu(dialog, trigger, closeRef, onClose);
    document.body.style.overflow = "hidden";
    const breakpoint = window.matchMedia("(min-width: 1024px)");
    const handleBreakpoint = () => onClose();
    breakpoint.addEventListener("change", handleBreakpoint);
    return () => {
      breakpoint.removeEventListener("change", handleBreakpoint);
      document.body.style.overflow = previousOverflow;
      stopAnimation();
      dialog.close();
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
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
        {isProducts ? <MenuText text={category.name} /> : category.name}<ArrowUpRight aria-hidden="true" size={20} />
      </Link>
    </li>
  ));

  return (
    <dialog
      ref={dialogRef}
      id={isProducts ? "products-navigation" : "mobile-navigation"}
      className={styles.dialog}
      data-variant={variant}
      data-expanded={!isProducts && productsExpanded}
      data-lenis-prevent
      aria-label={isProducts ? "Explore our products" : "Main navigation"}
      onCancel={(event) => { event.preventDefault(); requestClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) requestClose(); }}
    >
      <div className={styles.panel}>
        <div className={styles.topBar}>
          <Link href="/" onClick={onClose} aria-label="Wakefield — Home" className={styles.logoLink}>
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
              <Link key={card.href} href={card.href} aria-label={card.className === "collectionCard" ? `${card.label} — explore all products` : undefined} onClick={onClose} className={`${styles.card} ${styles[card.className]}`}>
                <Image src={card.image} alt="" fill unoptimized sizes="(min-width: 1024px) 30vw, 47vw" className={styles.cardImage} />
                {card.className === "collectionCard" ? (
                  <span className={styles.collectionTitle}>
                    {card.label.split(" ").map((word) => (
                      <span key={word} className={styles.labelMask}><span>{word}</span></span>
                    ))}
                  </span>
                ) : (
                  <span className={styles.cardLabel}><span className={styles.labelMask}><span>{card.label}</span></span><ArrowUpRight size={16} aria-hidden="true" /></span>
                )}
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
                  <Link href="/products" onClick={onClose} className={styles.allProducts}><MenuText text="View all products" /> <ArrowUpRight size={17} aria-hidden="true" /></Link>
                </>
              ) : (
                <ul className={styles.mainLinks}>
                  <li><Link href="/about-us" onClick={onClose} aria-current={pathname === "/about-us" ? "page" : undefined}><MenuText text="Our story" /></Link></li>
                  <li>
                    <button type="button" onClick={() => setProductsExpanded(!productsExpanded)} aria-expanded={productsExpanded} aria-controls="mobile-product-categories">
                      {productsExpanded ? "Back to menu" : <MenuText text="Our products" />} {productsExpanded ? <Minus size={20} aria-hidden="true" /> : <Plus size={20} aria-hidden="true" />}
                    </button>
                    <ul id="mobile-product-categories" hidden={!productsExpanded} className={styles.mobileCategories}>
                      <li><Link href="/products" onClick={onClose} className={styles.categoryLink}>All products <ArrowUpRight size={18} aria-hidden="true" /></Link></li>
                      {categoryLinks}
                    </ul>
                  </li>
                  <li><Link href="/brands" onClick={onClose} aria-current={pathname === "/brands" ? "page" : undefined}><MenuText text="Our brands" /></Link></li>
                  <li><Link href="/contact-us" onClick={onClose} aria-current={pathname === "/contact-us" ? "page" : undefined}><MenuText text="Visit our showroom" /></Link></li>
                  <li><Link href="/request-a-quote" onClick={onClose} aria-current={pathname === "/request-a-quote" ? "page" : undefined}><MenuText text="Request a quote" /> <ArrowUpRight size={22} aria-hidden="true" /></Link></li>
                </ul>
              )}
            </nav>
            <div className={styles.footer}>
              <div>
                <p className={styles.eyebrow}>Follow along</p>
                <a href="https://www.instagram.com/wakefield.ply/" target="_blank" rel="noopener noreferrer"><MenuText text="Instagram" /> <ArrowUpRight size={13} aria-hidden="true" /></a>
                <a href="https://www.facebook.com/wakefieldcraft/" target="_blank" rel="noopener noreferrer"><MenuText text="Facebook" /> <ArrowUpRight size={13} aria-hidden="true" /></a>
              </div>
              <div>
                <p className={styles.eyebrow}>Let’s talk</p>
                <a href={contactConfig.phoneHref}><MenuText text="Call us" /> <ArrowUpRight size={13} aria-hidden="true" /></a>
                <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer"><MenuText text="WhatsApp" /> <ArrowUpRight size={13} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}

function MenuText({ text }: { text: string }) {
  return (
    <span className={styles.menuText}>
      {text.split(" ").map((word, index, words) => {
        const offset = words.slice(0, index).join(" ").length;
        return (
          <span key={index} className={styles.word}>
            {index > 0 && " "}
            {Array.from(word, (letter, i) => (
              <span key={i} style={{ animationDelay: `calc(var(--row-delay, 200ms) + ${(offset + i) * 40}ms)` }}>{letter}</span>
            ))}
          </span>
        );
      })}
    </span>
  );
}

const easeOpen = cubicBezier(.19, 1, .22, 1);
const easeClose = (t: number) => t < .5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2;

function animateMenu(
  dialog: HTMLDialogElement,
  trigger: HTMLElement | null,
  closeRef: { current: () => void },
  onClose: () => void,
) {
  const quiet = window.matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)");
  if (!trigger || quiet.matches) {
    closeRef.current = onClose;
    return () => {};
  }

  const measure = () => {
    const button = trigger.getBoundingClientRect();
    const bounds = dialog.getBoundingClientRect();
    const x = button.left + button.width / 2 - bounds.left;
    const y = button.top + button.height / 2 - bounds.top;
    const radius = Math.max(0, Math.min(x, y, bounds.width - x, bounds.height - y, button.height));
    const corner = parseFloat(getComputedStyle(dialog).borderRadius);
    const gap = parseFloat(getComputedStyle(dialog.firstElementChild ?? dialog).paddingLeft);
    const tiles = Array.from(dialog.querySelectorAll<HTMLElement>(`.${styles.card}`), (tile) => ({
      tile, rect: tile.getBoundingClientRect(),
    }));
    return { bounds, x, y, radius, corner, gap, tiles };
  };
  let layout = measure();
  let progress = 0;
  let cards = 0;
  let media = 0;
  let labels = 0;

  function draw() {
    // Keep the contents stationary as the button-sized circle becomes a rounded rectangle.
    const { bounds, x, y, radius, corner, gap, tiles } = layout;
    const t = Math.max(0, Math.min(1, (progress - .55) / .35));
    const blend = t * t * (3 - 2 * t);
    const inset = (distance: number) =>
      distance * (1 - progress * blend) - radius * progress * (1 - blend);
    const round = progress * (radius + (corner - radius) * blend);
    dialog.style.clipPath = `inset(${inset(y)}px ${inset(bounds.width - x)}px ${inset(bounds.height - y)}px ${inset(x)}px round ${round}px)`;
    dialog.style.setProperty("--shade", String(progress));
    // Preserve the gutter and rounded card corners along the moving panel edge.
    for (const { tile, rect } of tiles) {
      const top = Math.max(0, bounds.top + inset(y) + gap - rect.top);
      const right = Math.max(0, rect.right - bounds.right + inset(bounds.width - x) + gap);
      const bottom = Math.max(rect.height * (1 - cards), rect.bottom - bounds.bottom + inset(bounds.height - y) + gap);
      const left = Math.max(rect.width * (1 - cards), bounds.left + inset(x) + gap - rect.left);
      tile.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round var(--card-radius, 13px))`;
    }
    dialog.style.setProperty("--zoom", String(1.12 - .12 * media));
    dialog.style.setProperty("--lift", `${110 * (1 - labels)}%`);
    dialog.style.setProperty("--detail", String(labels));
  }

  function finishOpen() {
    dialog.style.removeProperty("clip-path");
    for (const { tile } of layout.tiles) tile.style.removeProperty("clip-path");
    for (const key of ["shade", "zoom", "lift", "detail"]) {
      dialog.style.removeProperty("--" + key);
    }
  }

  draw();
  let animation = animate(0, 1, {
    duration: 1.3, ease: "linear",
    onUpdate(t) {
      progress = easeOpen(t);
      cards = easeOpen(Math.max(0, (t - .08) / .92));
      media = 1 - (1 - t) ** 2;
      labels = 1 - Math.min(1, (1 - t) / .82) ** 3;
      draw();
    },
    onComplete: finishOpen,
  });

  closeRef.current = () => {
    if (dialog.dataset.closing) return;
    animation.stop();
    if (quiet.matches) return onClose();
    layout = measure();
    dialog.dataset.closing = "true";
    const start = progress;
    const initial = { cards, media, labels };
    animation = animate(0, 1, {
      duration: Math.max(.12, .8 * start), ease: "linear",
      onUpdate(t) {
        const remaining = 1 - easeClose(t);
        // Fold back to a circle before shrinking into the trigger.
        progress = start <= .55 ? start * remaining
          : t < .65 ? start - (start - .55) * easeClose(t / .65)
          : .55 * (1 - easeClose((t - .65) / .35));
        cards = initial.cards * remaining;
        media = initial.media * remaining;
        labels = initial.labels * remaining;
        draw();
      },
      onComplete: onClose,
    });
  };

  const settle = () => {
    animation.stop();
    if (dialog.dataset.closing) onClose();
    else {
      progress = cards = media = labels = 1;
      finishOpen();
    }
  };
  quiet.addEventListener("change", settle);
  window.addEventListener("resize", settle);
  return () => {
    animation.stop();
    quiet.removeEventListener("change", settle);
    window.removeEventListener("resize", settle);
  };
}
