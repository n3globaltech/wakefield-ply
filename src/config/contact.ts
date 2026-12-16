export const contactConfig = {
  companyName: "Wakefield Plywoods Impex Pvt. Ltd.",
  addressLines: [
    "Mill Road, Valapattanam,",
    "Kannur, Kerala, India.",
  ],
  addressFull: "Mill Road, Valapattanam, Kannur, Kerala, India",
  addressConfirmed: false,
  addressConfirmationNote: "Confirm complete postal address and PIN code before publication.",
  phoneDisplay: "+91 99958 02155",
  phoneHref: "tel:+919995802155",
  phoneConfirmed: false,
  email: "info@wakefieldplywoods.in",
  emailHref: "mailto:info@wakefieldplywoods.in",
  emailConfirmed: false,
  // Dedicated WhatsApp number is marked [CONFIRM] in content spec; defaults to primary sales number if not configured via env
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919995802155",
  whatsappConfirmed: Boolean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
  whatsappNote:
    "Confirm dedicated WhatsApp sales number before publication.",
  businessHours: "To be confirmed with Wakefield showroom",
  businessHoursConfirmed: false,
  mapQuery: "Mill Road, Valapattanam, Kannur, Kerala, India",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Mill+Road,+Valapattanam,+Kannur,+Kerala,+India&output=embed",
  mapConfirmed: false,
} as const;

export function getWhatsAppUrl(prefilledText?: string): string {
  const base = `https://wa.me/${contactConfig.whatsappNumber.replace(/[^0-9]/g, "")}`;
  if (!prefilledText) return base;
  return `${base}?text=${encodeURIComponent(prefilledText)}`;
}
