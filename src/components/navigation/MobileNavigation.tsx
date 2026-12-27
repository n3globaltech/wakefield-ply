"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Phone, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { categories } from "@/data/categories";
import { mainNavLinks, primaryNavCta } from "@/data/navigation";
import { contactConfig, getWhatsAppUrl } from "@/config/contact";

type MobileNavigationProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const pathname = usePathname();
  const [productsExpanded, setProductsExpanded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) {
      setProductsExpanded(false);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col bg-warm-white lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Top bar */}
          <div className="flex h-[76px] items-center justify-between border-b border-border-stone px-5 sm:px-8">
            <Link
              href="/"
              onClick={onClose}
              className="text-sm font-semibold tracking-wider text-ink uppercase"
            >
              Wakefield Menu
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-border-stone bg-pure-white text-ink hover:border-wakefield-green"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Links */}
          <nav
            aria-label="Mobile Primary Navigation"
            className="flex-1 overflow-y-auto px-5 py-6 sm:px-8"
          >
            <ul className="space-y-1">
              {mainNavLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                if (link.hasDropdown) {
                  return (
                    <li key={link.href} className="border-b border-border-stone/70 pb-1">
                      <button
                        type="button"
                        onClick={() => setProductsExpanded((prev) => !prev)}
                        aria-expanded={productsExpanded}
                        className={`flex min-h-[48px] w-full items-center justify-between text-left text-[18px] font-semibold ${
                          isActive ? "text-wakefield-green" : "text-ink"
                        }`}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-200 ${
                            productsExpanded ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {productsExpanded && (
                        <ul className="mt-1 mb-2 grid grid-cols-1 gap-1 border-l-2 border-pale-sage pl-3">
                          <li>
                            <Link
                              href={link.href}
                              onClick={onClose}
                              className={`flex min-h-[44px] items-center text-[15px] font-medium ${
                                pathname === link.href
                                  ? "font-semibold text-wakefield-green"
                                  : "text-ink/85 hover:text-ink"
                              }`}
                            >
                              All Products
                            </Link>
                          </li>
                          {categories.map((cat) => {
                            const catHref = `/products/${cat.slug}`;
                            const isCatActive = pathname === catHref;
                            return (
                              <li key={cat.slug}>
                                <Link
                                  href={catHref}
                                  onClick={onClose}
                                  className={`flex min-h-[44px] items-center text-[15px] font-medium ${
                                    isCatActive
                                      ? "text-wakefield-green font-semibold"
                                      : "text-muted hover:text-ink"
                                  }`}
                                >
                                  {cat.name}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={link.href} className="border-b border-border-stone/70">
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className={`flex min-h-[48px] items-center text-[18px] font-semibold ${
                        isActive ? "text-wakefield-green" : "text-ink"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-7 space-y-3">
              <Link
                href={primaryNavCta.href}
                onClick={onClose}
                className="flex min-h-[52px] w-full items-center justify-center rounded-[3px] bg-wakefield-green px-6 text-[15px] font-semibold text-pure-white hover:bg-deep-forest"
              >
                {primaryNavCta.label}
              </Link>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  href={contactConfig.phoneHref}
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-[3px] border border-border-stone bg-pure-white px-3 text-[13px] font-semibold text-ink hover:border-wakefield-green"
                >
                  <Phone className="h-4 w-4 text-wakefield-green" aria-hidden="true" />
                  <span>Call Us</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-[3px] border border-wakefield-green/30 bg-pale-sage/40 px-3 text-[13px] font-semibold text-wakefield-green hover:bg-wakefield-green hover:text-pure-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
