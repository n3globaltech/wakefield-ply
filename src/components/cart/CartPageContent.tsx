"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Minus, Plus, Trash2, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { formatCartPrice, useCart } from "./CartProvider";
import { FoldSend } from "@/components/motion/FoldSend";

export function CartPageContent() {
  const reduceMotion = useReducedMotion();
  const { items, removeItem, clearCart, setQuantity } = useCart();
  const formRef = useRef<HTMLFormElement | null>(null);
  const submitButtonRef = useRef<HTMLButtonElement | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [requestedCount, setRequestedCount] = useState(0);
  const [formError, setFormError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!quoteOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setQuoteOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [quoteOpen]);

  const openModal = () => {
    setSubmitted(false);
    setFormError(null);
    setRequestedCount(itemCount);
    setQuoteOpen(true);
  };

  const closeModal = () => {
    setQuoteOpen(false);
  };

  const handleSendQuote = async () => {
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setFormError("Please enter your name, phone number, and email.");
      formRef.current?.reportValidity();
      throw new Error("Missing required fields");
    }
    if (formRef.current && !formRef.current.checkValidity()) {
      setFormError("Please enter a valid email address and phone number.");
      formRef.current.reportValidity();
      throw new Error("Invalid form fields");
    }
    setFormError(null);
    await new Promise((resolve) => setTimeout(resolve, 650));
  };

  if (!items.length && !quoteOpen) {
    return (
      <div className="mx-auto flex min-h-[50svh] max-w-[760px] flex-col items-center justify-center px-6 text-center">
        <h1 className="text-[38px] font-medium tracking-[-0.05em]">Your cart is empty</h1>
        <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">
          Explore our product ranges and add items to build a quote list.
        </p>
        <Link
          href="/products"
          className="mt-7 inline-flex min-h-12 items-center rounded-full bg-ink px-7 text-[11px] font-medium uppercase tracking-[0.05em] text-white hover:bg-wakefield-green"
        >
          Explore products
        </Link>
      </div>
    );
  }

  return (
    <>
      {items.length > 0 ? (
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.7fr)] lg:gap-16 lg:px-14">
          <section>
            <div className="mb-7 flex items-end justify-between border-b border-border-stone pb-5">
              <h1 className="text-[38px] font-medium tracking-[-0.05em] sm:text-[48px]">Your cart</h1>
              <span className="text-[12px] text-muted">{itemCount} items</span>
            </div>
            <div className="divide-y divide-border-stone">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="grid grid-cols-[100px_minmax(0,1fr)_auto] gap-4 py-5 sm:grid-cols-[140px_minmax(0,1fr)_auto] sm:gap-6"
                >
                  <Link href={`/product/${item.slug}`} className="relative aspect-[4/5] bg-[#f1eee8]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      unoptimized={item.image.endsWith(".svg")}
                      sizes="140px"
                      className="object-contain p-3"
                    />
                  </Link>
                  <div className="flex flex-col justify-between py-1">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.08em] text-muted">
                        {item.category}
                      </p>
                      <Link
                        href={`/product/${item.slug}`}
                        className="mt-1 block text-[16px] font-medium hover:text-wakefield-green sm:text-[18px]"
                      >
                        {item.name}
                      </Link>
                      {item.brand && <p className="mt-1 text-[12px] text-muted">{item.brand}</p>}
                    </div>
                    <div className="mt-4 flex items-center gap-3">
                      <div className="inline-flex h-9 items-center gap-3 border border-border-stone px-2">
                        <button
                          type="button"
                          onClick={() => setQuantity(item.id, item.quantity - 1)}
                          aria-label={`Decrease ${item.name} quantity`}
                          className="p-1"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-4 text-center text-[12px]">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => setQuantity(item.id, item.quantity + 1)}
                          aria-label={`Increase ${item.name} quantity`}
                          className="p-1"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.05em] text-muted hover:text-ink"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                  <p className="pt-1 text-[13px] font-medium">{formatCartPrice(item.price * item.quantity)}</p>
                </article>
              ))}
            </div>
          </section>

          <aside className="h-fit bg-[#f1eee8] p-6 sm:p-8 lg:sticky lg:top-28">
            <h2 className="text-[18px] font-medium">Quote summary</h2>
            <div className="mt-5 flex justify-between border-t border-ink/10 pt-4 text-[13px]">
              <span>Estimated total</span>
              <span className="font-medium">{formatCartPrice(total)}</span>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-muted">
              These are indicative sample prices only. Final pricing and availability will be confirmed by the Wakefield team.
            </p>
            <button
              type="button"
              onClick={openModal}
              className="mt-6 flex min-h-12 w-full cursor-pointer items-center justify-center rounded-full bg-ink px-6 text-[11px] font-medium uppercase tracking-[0.05em] text-white transition-colors hover:bg-wakefield-green"
            >
              Request a quote
            </button>
            <Link
              href="/products"
              className="mt-4 block text-center text-[11px] font-medium uppercase tracking-[0.04em] text-muted underline underline-offset-4 hover:text-ink"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      ) : (
        <div className="mx-auto flex min-h-[50svh] max-w-[760px] flex-col items-center justify-center px-6 text-center">
          <h1 className="text-[38px] font-medium tracking-[-0.05em]">Your cart is empty</h1>
        </div>
      )}

      {/* Request Quote Modal */}
      <AnimatePresence>
        {quoteOpen && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-quote-modal-title"
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-md bg-[#faf7f0] p-6 text-ink shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close quote modal"
                className="absolute right-4 top-4 cursor-pointer p-1.5 text-muted transition-colors hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>

              {submitted ? (
                <div className="py-4 text-center">
                  <CheckCircle2
                    className="mx-auto h-11 w-11 text-wakefield-green"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <h2
                    id="cart-quote-modal-title"
                    className="mt-4 text-[24px] font-medium tracking-[-0.03em]"
                  >
                    Quote Request Sent
                  </h2>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-muted">
                    Thank you, {name || "valued customer"}. Our Wakefield team has received your quote request for {requestedCount} item{requestedCount === 1 ? "" : "s"} and will contact you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="mt-6 inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full bg-ink px-6 text-[11px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-wakefield-green"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <div>
                  <h2
                    id="cart-quote-modal-title"
                    className="text-[24px] font-medium tracking-[-0.03em]"
                  >
                    Request a quote
                  </h2>
                  <p className="mt-1.5 text-[13px] text-muted">
                    Share your details and we will send pricing for your {requestedCount} selected item{requestedCount === 1 ? "" : "s"}.
                  </p>

                  <form
                    ref={formRef}
                    onSubmit={(event) => {
                      event.preventDefault();
                      submitButtonRef.current?.click();
                    }}
                    noValidate
                    className="mt-6 space-y-4"
                  >
                    <label className="block space-y-1.5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink/80">
                        Name
                      </span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Your full name"
                        className="block min-h-11 w-full border border-ink/25 bg-pure-white px-3 text-[14px] outline-none transition-colors focus:border-wakefield-green"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink/80">
                        Phone
                      </span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder="+91 98765 43210"
                        className="block min-h-11 w-full border border-ink/25 bg-pure-white px-3 text-[14px] outline-none transition-colors focus:border-wakefield-green"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink/80">
                        Email
                      </span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@example.com"
                        className="block min-h-11 w-full border border-ink/25 bg-pure-white px-3 text-[14px] outline-none transition-colors focus:border-wakefield-green"
                      />
                    </label>

                    {formError && (
                      <p className="text-[12px] text-red-700" role="alert">
                        {formError}
                      </p>
                    )}

                    <div className="pt-2">
                      <FoldSend
                        ref={submitButtonRef}
                        onSend={handleSendQuote}
                        onSuccess={() => {
                          clearCart();
                          setSubmitted(true);
                        }}
                        label="Send Now"
                        pendingLabel="Sending"
                        successLabel="Sent"
                        retryLabel="Try again"
                      />
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
