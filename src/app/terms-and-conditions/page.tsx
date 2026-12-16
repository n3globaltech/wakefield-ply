import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { contactConfig } from "@/config/contact";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Terms & Conditions | Wakefield Plywoods Impex Pvt. Ltd.",
  description:
    "Terms and conditions governing the use of the Wakefield Plywoods Impex Pvt. Ltd. product catalogue and enquiry website.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <PageHero
        eyebrow="LEGAL"
        title="Terms & Conditions"
        description={`Terms governing use of the ${siteConfig.legalName} digital catalogue and enquiry website.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <section className="bg-pure-white">
        <Container size="narrow" className="py-14 sm:py-20 space-y-8">
          <div className="rounded-[4px] border border-border-stone bg-warm-white p-5 text-[13px] leading-[1.6] text-muted">
            Pre-publication notice: These Terms &amp; Conditions are a draft
            template for the Wakefield showcase website and should be reviewed by{" "}
            {siteConfig.legalName} prior to publication.
          </div>

          <div className="space-y-6 text-[16px] leading-[1.7] text-ink/90">
            <section className="space-y-2">
              <h2 className="text-[22px] font-semibold text-ink">
                1. Catalogue &amp; Showcase Purpose
              </h2>
              <p className="text-muted">
                This website serves as a product showcase and sales enquiry
                platform for {siteConfig.legalName}. Displaying a product
                category, brand or product line on this website does not
                constitute an online offer for sale, binding quotation or
                guarantee of real-time stock availability.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-[22px] font-semibold text-ink">
                2. Product Specifications &amp; Imagery
              </h2>
              <p className="text-muted">
                Product names, finishes, dimensions and technical details are
                subject to confirmation against official manufacturer or
                Wakefield datasheets and physical showroom samples. Placeholder
                imagery shown during catalogue onboarding is illustrative only.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-[22px] font-semibold text-ink">
                3. Quotations &amp; Orders
              </h2>
              <p className="text-muted">
                Formal quotations, pricing, delivery timelines and commercial
                terms are provided directly by the Wakefield sales team outside
                the website upon reviewing your enquiry.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-[22px] font-semibold text-ink">
                4. Contact Information
              </h2>
              <p className="text-muted">
                For questions regarding these terms, reach{" "}
                {siteConfig.legalName} at {contactConfig.addressFull}, or email{" "}
                <a
                  href={contactConfig.emailHref}
                  className="font-semibold text-wakefield-green underline"
                >
                  {contactConfig.email}
                </a>
                .
              </p>
            </section>
          </div>
        </Container>
      </section>
    </>
  );
}
