export const enquiryEnabled = process.env.NEXT_PUBLIC_ENQUIRY_FORMS_ENABLED === "true" &&
  Boolean(process.env.NEXT_PUBLIC_API_BASE_URL?.trim());

const phoneDisplay = "+91 99950 95054";
const phoneDigits = phoneDisplay.replace(/\D/g, "");

export const contactConfig = {
  companyName: "Wakefield Plywoods Impex Pvt. Ltd.",
  addressLines: [
    "Mill Road, Valapattanam,",
    "Kannur, Kerala, India.",
  ],
  addressFull: "Mill Road, Valapattanam, Kannur, Kerala, India",
  addressConfirmed: false,
  addressConfirmationNote: "Confirm complete postal address and PIN code before publication.",
  phoneDisplay,
  phoneHref: `tel:+${phoneDigits}`,
  phoneConfirmed: true,
  email: "info@wakefieldplywoods.in",
  emailHref: "mailto:info@wakefieldplywoods.in",
  emailConfirmed: false,
  whatsappNumber: phoneDigits,
  businessHours: "To be confirmed with Wakefield showroom",
  businessHoursConfirmed: false,
  mapQuery: "Mill Road, Valapattanam, Kannur, Kerala, India",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Mill+Road,+Valapattanam,+Kannur,+Kerala,+India&output=embed",
  mapConfirmed: false,
} as const;

export function getWhatsAppUrl(prefilledText?: string): string {
  const base = `https://wa.me/${contactConfig.whatsappNumber}`;
  if (!prefilledText) return base;
  return `${base}?text=${encodeURIComponent(prefilledText)}`;
}
