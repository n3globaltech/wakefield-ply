"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/config/contact";

type WhatsAppButtonProps = {
  message?: string;
  label?: string;
  variant?: "inline" | "floating";
  className?: string;
};

export function WhatsAppButton({
  message = "Hello Wakefield, I would like to enquire about your products.",
  label = "WhatsApp Us",
  variant = "inline",
  className = "",
}: WhatsAppButtonProps) {
  const href = getWhatsAppUrl(message);

  if (variant === "floating") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Wakefield on WhatsApp"
        className={`fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2.5 rounded-full border border-deep-forest/20 bg-wakefield-green px-4 text-[13px] font-semibold text-pure-white shadow-sm transition-all duration-200 hover:bg-deep-forest hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wakefield-green ${className}`}
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[3px] border border-wakefield-green/35 bg-pale-sage/45 px-5 text-[14px] font-semibold text-wakefield-green transition-colors duration-200 hover:bg-wakefield-green hover:text-pure-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wakefield-green ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
