import { Suspense } from "react";
import type { Metadata } from "next";
import { Phone, MessageCircle, Mail } from "lucide-react";
import { contactConfig, getWhatsAppUrl } from "@/config/contact";
import { Container } from "@/components/ui/Container";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { PageHero } from "@/components/sections/PageHero";
import { QuoteForm } from "@/components/forms/QuoteForm";

export const metadata: Metadata = {
  title: "Request a Quote | Wakefield Plywoods Impex Pvt. Ltd.",
  description:
    "Request a product quotation from Wakefield for plywood, hardware, wall panels, WPC & PVC, floorings, laminates, kitchen accessories or door fittings.",
  alternates: {
    canonical: "/request-a-quote",
  },
};

export default function RequestAQuotePage() {
  return (
    <>
      <PageHero
        eyebrow="QUOTATION REQUEST"
        title="Request a Quote"
        description="Tell us about the products you are interested in. Share your requirements and our team will contact you with the relevant product information and quotation assistance."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Request a Quote" },
        ]}
      />

      <section className="bg-pure-white">
        <Container className="py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Quote Form */}
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-[4px] border border-border-stone bg-warm-white p-8 text-[15px] text-muted">
                    Loading quote request form...
                  </div>
                }
              >
                <QuoteForm />
              </Suspense>
            </div>

            {/* Sidebar: What Happens Next & Direct Contact */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-[4px] border border-border-stone bg-warm-white p-6 sm:p-8 space-y-5">
                <EyebrowLabel>HOW IT WORKS</EyebrowLabel>
                <h2 className="text-[20px] font-semibold text-ink">
                  What Happens Next
                </h2>
                <ol className="space-y-4 text-[14px] leading-[1.6] text-muted">
                  <li className="flex gap-3">
                    <span className="font-serif text-[18px] text-wakefield-green leading-none pt-0.5">
                      01
                    </span>
                    <span>
                      Share your selected category, product line, and approximate
                      project quantities.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-serif text-[18px] text-wakefield-green leading-none pt-0.5">
                      02
                    </span>
                    <span>
                      Our sales team reviews available options, finishes and
                      current stock across our showroom categories.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-serif text-[18px] text-wakefield-green leading-none pt-0.5">
                      03
                    </span>
                    <span>
                      We reach out via phone, WhatsApp or email with product
                      information and quotation details.
                    </span>
                  </li>
                </ol>
              </div>

              <div className="rounded-[4px] border border-border-stone bg-deep-forest p-6 sm:p-8 text-pure-white space-y-4">
                <EyebrowLabel tone="light">DIRECT ASSISTANCE</EyebrowLabel>
                <h3 className="text-[20px] font-semibold">
                  Prefer Speaking Directly?
                </h3>
                <p className="text-[14px] leading-[1.6] text-pale-sage/85">
                  Connect with our showroom team directly by phone or WhatsApp
                  for quick availability checks.
                </p>

                <div className="space-y-3 pt-2 text-[14px]">
                  <a
                    href={contactConfig.phoneHref}
                    className="flex items-center gap-2.5 text-pure-white hover:text-pale-sage"
                  >
                    <Phone className="h-4 w-4 text-pale-sage" aria-hidden="true" />
                    <span>{contactConfig.phoneDisplay}</span>
                  </a>
                  <a
                    href={getWhatsAppUrl("Hello Wakefield, I would like to request a quote.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-pure-white hover:text-pale-sage"
                  >
                    <MessageCircle className="h-4 w-4 text-pale-sage" aria-hidden="true" />
                    <span>WhatsApp Sales Desk</span>
                  </a>
                  <a
                    href={contactConfig.emailHref}
                    className="flex items-center gap-2.5 text-pure-white hover:text-pale-sage break-all"
                  >
                    <Mail className="h-4 w-4 text-pale-sage" aria-hidden="true" />
                    <span>{contactConfig.email}</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
