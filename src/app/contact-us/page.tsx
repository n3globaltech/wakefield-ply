import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { contactConfig, getWhatsAppUrl } from "@/config/contact";
import { Container } from "@/components/ui/Container";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Wakefield Plywoods Impex Pvt. Ltd.",
  description:
    "Contact Wakefield Plywoods Impex Pvt. Ltd. in Kannur, Kerala by phone, email, WhatsApp or our enquiry form.",
  alternates: {
    canonical: "/contact-us",
  },
};

export default function ContactUsPage() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT WAKEFIELD"
        title="Let’s Talk About Your Requirements"
        description="Looking for a product, exploring options for an upcoming project or interested in working with Wakefield? Contact our team. We will be happy to assist you."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />

      <section className="border-b border-border-stone bg-pure-white">
        <Container className="py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Contact Details & Map */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <EyebrowLabel>SHOWROOM &amp; OFFICE DETAILS</EyebrowLabel>
                <h2 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.02em] text-ink">
                  {contactConfig.companyName}
                </h2>
                <p className="text-[15px] leading-[1.6] text-muted">
                  Reach out directly via phone, WhatsApp, email, or visit our
                  showroom location in Valapattanam, Kannur.
                </p>
              </div>

              <div className="divide-y divide-border-stone rounded-[4px] border border-border-stone bg-warm-white">
                <div className="flex items-start gap-3.5 p-5">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-wakefield-green"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">
                      Phone {!contactConfig.phoneConfirmed && "[CONFIRM]"}
                    </p>
                    <a
                      href={contactConfig.phoneHref}
                      className="block text-[16px] font-semibold text-ink hover:text-wakefield-green"
                    >
                      {contactConfig.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-5">
                  <MessageCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-wakefield-green"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">
                      WhatsApp {!contactConfig.whatsappConfirmed && "[CONFIRM]"}
                    </p>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-[16px] font-semibold text-wakefield-green hover:underline"
                    >
                      Chat on WhatsApp →
                    </a>
                    {!contactConfig.whatsappConfirmed && (
                      <p className="text-[12px] text-muted">
                        {contactConfig.whatsappNote}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-5">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-wakefield-green"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">
                      Email {!contactConfig.emailConfirmed && "[CONFIRM]"}
                    </p>
                    <a
                      href={contactConfig.emailHref}
                      className="block text-[16px] font-semibold text-ink break-all hover:text-wakefield-green"
                    >
                      {contactConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-5">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-wakefield-green"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">
                      Address {!contactConfig.addressConfirmed && "[CONFIRM]"}
                    </p>
                    <address className="not-italic text-[15px] leading-[1.6] text-ink">
                      {contactConfig.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                    {!contactConfig.addressConfirmed && (
                      <p className="text-[12px] text-muted">
                        {contactConfig.addressConfirmationNote}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-5">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-wakefield-green"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">
                      Business Hours [CONFIRM]
                    </p>
                    <p className="text-[14px] text-muted">
                      {contactConfig.businessHours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="space-y-2">
                <div className="overflow-hidden rounded-[4px] border border-border-stone bg-soft-stone">
                  <iframe
                    title="Wakefield Plywoods Impex Pvt. Ltd. Location Map"
                    src={contactConfig.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[280px] w-full border-0"
                  />
                </div>
                <p className="text-[12px] text-muted">
                  Location pin based on supplied address (Mill Road,
                  Valapattanam, Kannur). Confirm exact Google Maps showroom pin
                  prior to publication.
                </p>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
