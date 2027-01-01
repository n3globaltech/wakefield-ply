"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, CheckCircle2, FileText, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { z } from "zod";
import { FoldSend } from "@/components/motion/FoldSend";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { submitEnquiry } from "@/lib/api/enquiries";
import { quoteFormSchema } from "@/lib/validations/enquiry";
import type { CartLine } from "./CartProvider";

type Props = {
  items: CartLine[];
  onSent: () => void;
  onClose: () => void;
};

const enquiryEnabled = process.env.NEXT_PUBLIC_CART_ENQUIRY_ENABLED === "true" &&
  Boolean(process.env.NEXT_PUBLIC_API_BASE_URL?.trim());

const cartQuoteSchema = quoteFormSchema.omit({ consent: true }).extend({
  location: z.string().trim().min(2, "Please enter your city or town.").max(100, "Location is too long."),
});

const fields = [
  { name: "fullName", label: "Name", type: "text", autoComplete: "name" },
  { name: "mobileNumber", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "location", label: "Location (city or town)", type: "text", autoComplete: "address-level2" },
  { name: "email", label: "Email (optional)", type: "email", autoComplete: "email" },
];

export function CartQuoteModal({ items, onSent, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const reduceMotion = useReducedMotion();
  const [sent, setSent] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showNotice, setShowNotice] = useState(false);
  const [error, setError] = useState("");
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const message = "Please quote for the following items:\n" +
    items.map(item => `${item.name} × ${item.quantity} (${item.id})`).join("\n");

  useEffect(() => {
    const modal = dialog.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    modal.showModal();
    return () => {
      modal.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  function selectForm(selected: boolean) {
    if (!enquiryEnabled) {
      setShowNotice(true);
      return;
    }
    if (form.current?.querySelector('[aria-busy="true"]')) return;
    setError("");
    setShowForm(selected);
  }

  function close() {
    if (!form.current?.querySelector('[aria-busy="true"]')) onClose();
  }

  async function send() {
    const data = new FormData(form.current!);
    const result = cartQuoteSchema.safeParse({
      fullName: data.get("fullName"),
      mobileNumber: data.get("mobileNumber"),
      location: data.get("location"),
      email: data.get("email"),
      category: [...new Set(items.map(item => item.category))].join(", "),
      quantity: String(count),
      message,
    });
    if (!result.success) {
      setError(result.error.issues[0].message);
      throw result.error;
    }
    setError("");
    try {
      const { location, ...quote } = result.data;
      const response = await submitEnquiry({
        ...quote,
        message: `Location: ${location}\n${quote.message}`,
        email: result.data.email || undefined,
        enquiryType: "quote-request",
        sourcePage: window.location.pathname,
        submittedAt: new Date().toISOString(),
      }, AbortSignal.timeout(15000));
      if (!response.ok || response.mode !== "live") throw new Error("Quote not delivered");
    } catch (cause) {
      setError("Your request wasn’t sent. Your cart is saved. You can also request a quote on WhatsApp.");
      throw cause;
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="cart-quote-title"
      data-lenis-prevent
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === event.currentTarget) close(); }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto overscroll-contain bg-transparent p-0 text-ink shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-[2px]"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative bg-[#faf7f0] p-6 sm:p-8"
      >
        <button type="button" onClick={close} aria-label="Close quote modal"
          className="absolute right-2 top-2 grid size-11 cursor-pointer place-items-center text-muted hover:text-ink">
          <X size={18} />
        </button>
        {sent ? (
          <div className="py-4 text-center" role="status">
            <CheckCircle2 className="mx-auto size-11 text-wakefield-green" aria-hidden="true" />
            <h2 id="cart-quote-title" className="mt-4 text-2xl font-medium">Quote request sent</h2>
            <p className="mt-2 text-sm text-muted">Our team will contact you shortly about your quote.</p>
            <button type="button" onClick={close} className="mt-6 min-h-11 w-full rounded-full bg-ink text-sm text-white">Done</button>
          </div>
        ) : (
          <>
            <h2 id="cart-quote-title" className="pr-7 text-2xl font-medium tracking-tight">Request a quote</h2>
            <p className="mt-1.5 text-[13px] text-muted">Get pricing for {count} selected {count === 1 ? "item" : "items"}.</p>
            {showForm ? (
              <button type="button" onClick={() => selectForm(false)}
                className="my-2 flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium text-wakefield-green">
                <ArrowLeft size={16} aria-hidden="true" /> Back to options
              </button>
            ) : (
              <div className="mt-5 grid gap-3">
                <WhatsAppButton message={message} label="WhatsApp" />
                <button type="button" onClick={() => selectForm(true)}
                  className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-[3px] border border-ink/30 text-sm font-semibold hover:bg-ink/5">
                  <FileText size={17} aria-hidden="true" /> Enquiry form
                  {!enquiryEnabled && (
                    <span className="rounded-full bg-ink/5 px-2 py-1 text-xs font-medium text-muted">Coming soon</span>
                  )}
                </button>
                {showNotice && (
                  <p role="status" className="text-center text-sm text-muted">
                    For now, we only accept orders and quote requests through WhatsApp.
                  </p>
                )}
              </div>
            )}
            {enquiryEnabled && <form hidden={!showForm} ref={form} onSubmit={event => event.preventDefault()} className="space-y-4">
              {fields.map(field => (
                <label key={field.name} className="block space-y-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink/80">{field.label}</span>
                  <input
                    name={field.name}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    maxLength={field.name === "location" ? 100 : undefined}
                    required={field.type !== "email"}
                    className="block min-h-11 w-full border border-ink/25 bg-pure-white px-3 text-base outline-none focus:border-wakefield-green"
                  />
                </label>
              ))}
              {error && <p role="alert" className="text-[13px] text-red-700">{error}</p>}
              <div className="[&>button]:w-full">
                <FoldSend onSend={send} onSuccess={() => { setSent(true); onSent(); }} label="Send request" />
              </div>
            </form>}
          </>
        )}
      </motion.div>
    </dialog>
  );
}
