"use client";

import { getWhatsAppUrl } from "@/config/contact";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5 shrink-0">
      <path fillRule="evenodd" d="M20.52 3.48A11.88 11.88 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.1.55 4.16 1.6 5.97L0 24l6.23-1.63a11.94 11.94 0 0 0 5.82 1.48h.01C18.65 23.85 24 18.49 24 11.9c0-3.19-1.24-6.18-3.48-8.42ZM12.06 21.83h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.9 9.9 0 0 1-1.56-5.28c0-5.48 4.46-9.94 9.94-9.94 2.65 0 5.14 1.04 7.02 2.91a9.87 9.87 0 0 1 2.9 7.03c0 5.47-4.46 9.88-9.93 9.88Z" />
      <path d="M17.51 14.34c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.94 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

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
        <WhatsAppIcon />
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
      <WhatsAppIcon />
      <span>{label}</span>
    </a>
  );
}
