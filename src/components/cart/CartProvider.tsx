"use client";

import { CartQuoteModal } from "./CartQuoteModal";
import Image from "next/image";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Minus, Plus, X } from "lucide-react";

export type CartProduct = {
  id: string;
  slug: string;
  name: string;
  category: string;
  brand?: string;
  image: string;
  price: number;
};

export type CartLine = CartProduct & { quantity: number };

type CartContextValue = {
  items: CartLine[];
  isOpen: boolean;
  addItem: (product: CartProduct, suggestions?: CartProduct[]) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  setQuantity: (id: string, quantity: number) => void;
  closeCart: () => void;
  openQuote: () => void;
  suggestions: CartProduct[];
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "wakefield-cart-v1";

export function formatCartPrice(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used within CartProvider");
  return cart;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [suggestions, setSuggestions] = useState<CartProduct[]>([]);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved) as CartLine[]);
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [hydrated, items]);

  const addItem = useCallback((product: CartProduct, paired: CartProduct[] = []) => {
    setItems((current) => {
      const existing = current.find((item) => item.id === product.id);
      return existing
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
    if (paired.length) setSuggestions(paired.filter((item) => item.id !== product.id));
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const setQuantity = useCallback((id: string, quantity: number) => {
    if (quantity < 1) return removeItem(id);
    setItems((current) => current.map((item) => item.id === id ? { ...item, quantity } : item));
  }, [removeItem]);

  const value = useMemo(() => ({
    items,
    isOpen,
    addItem,
    removeItem,
    clearCart,
    setQuantity,
    closeCart: () => setIsOpen(false),
    openQuote: () => {
      setIsOpen(false);
      setQuoteOpen(true);
    },
    suggestions,
  }), [items, isOpen, addItem, removeItem, clearCart, setQuantity, suggestions]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
      {quoteOpen && (
        <CartQuoteModal items={items} onSent={clearCart} onClose={() => setQuoteOpen(false)} />
      )}
    </CartContext.Provider>
  );
}

function CartDrawer() {
  const { items, isOpen, closeCart, openQuote, removeItem, setQuantity, addItem, suggestions } = useCart();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeCart]);

  return (
    <div
      hidden={!isOpen}
      inert={!isOpen}
      className={`fixed inset-0 z-[100] ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        tabIndex={isOpen ? 0 : -1}
        aria-label="Close cart"
        onClick={closeCart}
        className={`absolute inset-0 bg-ink/25 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[520px] flex-col bg-[#f0ede8] shadow-2xl transition-transform duration-300 ease-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <header className="flex h-[66px] shrink-0 items-center justify-between border-b border-ink/10 px-6">
          <div className="flex items-center gap-3">
            <h2 className="text-[18px] font-medium">Your cart</h2>
            <span className="text-[12px] text-muted">({items.reduce((sum, item) => sum + item.quantity, 0)})</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/cart" onClick={closeCart} className="text-[10px] font-medium uppercase tracking-[0.05em] hover:text-wakefield-green">
              View cart
            </Link>
            <button type="button" onClick={closeCart} aria-label="Close cart" className="p-1 text-ink/70 hover:text-ink">
              <X className="h-5 w-5" />
            </button>
          </div>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <p className="text-[15px] text-muted">Your cart is empty.</p>
            <Link href="/products" onClick={closeCart} className="text-[12px] font-medium underline underline-offset-4">Explore products</Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6">
              <div className="divide-y divide-ink/10">
                {items.map((item) => (
                  <article key={item.id} className="flex gap-4 py-5">
                    <Link href={`/product/${item.slug}`} onClick={closeCart} className="relative h-[100px] w-[78px] shrink-0 bg-[#faf7f0]">
                      <Image src={item.image} alt={item.name} fill unoptimized={item.image.endsWith(".svg")} sizes="78px" className="object-contain p-2" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <Link href={`/product/${item.slug}`} onClick={closeCart} className="line-clamp-2 text-[14px] font-medium hover:text-wakefield-green">{item.name}</Link>
                        <span className="shrink-0 text-[13px]">{formatCartPrice(item.price * item.quantity)}</span>
                      </div>
                      <p className="mt-1 text-[11px] text-muted">{item.brand || item.category}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button type="button" onClick={() => setQuantity(item.id, item.quantity - 1)} aria-label={`Decrease ${item.name} quantity`} className="p-1 text-ink/70 hover:text-ink"><Minus className="h-3.5 w-3.5" /></button>
                          <span className="min-w-3 text-center text-[12px]">{item.quantity}</span>
                          <button type="button" onClick={() => setQuantity(item.id, item.quantity + 1)} aria-label={`Increase ${item.name} quantity`} className="p-1 text-ink/70 hover:text-ink"><Plus className="h-3.5 w-3.5" /></button>
                        </div>
                        <button type="button" onClick={() => removeItem(item.id)} className="text-[10px] uppercase tracking-[0.04em] text-muted hover:text-ink">Remove</button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {suggestions.filter((suggestion) => !items.some((item) => item.id === suggestion.id)).length > 0 && (
                <section className="border-t border-ink/10 py-5">
                  <h3 className="mb-3 text-[15px] font-medium">Often paired with</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {suggestions.filter((suggestion) => !items.some((item) => item.id === suggestion.id)).slice(0, 2).map((suggestion) => (
                      <article key={suggestion.id} className="bg-[#faf7f0] p-3">
                        <div className="flex items-center gap-2">
                          <span className="relative h-12 w-12 shrink-0 bg-white">
                            <Image src={suggestion.image} alt="" fill unoptimized={suggestion.image.endsWith(".svg")} sizes="48px" className="object-contain p-1" />
                          </span>
                          <div className="min-w-0">
                            <p className="line-clamp-2 text-[11px]">{suggestion.name}</p>
                            <p className="mt-1 text-[11px] text-muted">{formatCartPrice(suggestion.price)}</p>
                          </div>
                        </div>
                        <button type="button" onClick={() => addItem(suggestion)} className="mt-3 w-full text-left text-[10px] font-medium uppercase tracking-[0.04em] hover:text-wakefield-green">Add to cart</button>
                      </article>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <footer className="shrink-0 border-t border-ink/10 bg-[#f0ede8] px-6 pb-5">
              <details className="group border-b border-ink/10 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[12px]">
                  Indicative pricing. Final details confirmed by Wakefield.
                  <Plus className="h-4 w-4 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-2 text-[11px] leading-relaxed text-muted">Prices shown are sample UI values only. Our team will confirm current pricing and availability when you request a quote.</p>
              </details>
              <div className="flex items-center justify-between py-4 text-[13px]">
                <span>Estimated total</span>
                <span className="font-medium">{formatCartPrice(total)}</span>
              </div>
              <button type="button" onClick={openQuote} className="flex w-full cursor-pointer min-h-12 items-center justify-center rounded-full bg-ink px-6 text-[11px] font-medium uppercase tracking-[0.05em] text-white transition-colors hover:bg-wakefield-green">
                Request a quote · {formatCartPrice(total)}
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
