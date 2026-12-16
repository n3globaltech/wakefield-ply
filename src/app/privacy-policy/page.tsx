import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { contactConfig } from "@/config/contact";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy | Wakefield Plywoods Impex Pvt. Ltd.",
  description:
    "Privacy Policy describing how Wakefield Plywoods Impex Pvt. Ltd. handles product enquiry and quote request information.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="LEGAL"
        title="Privacy Policy"
        description={`Information on how ${siteConfig.legalName} collects and uses enquiry details submitted through this website.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="bg-pure-white">
        <Container size="narrow" className="py-14 sm:py-20 space-y-8">
          <div className="rounded-[4px] border border-border-stone bg-warm-white p-5 text-[13px] leading-[1.6] text-muted">
            Pre-publication notice: This Privacy Policy is a structured draft
            for the Wakefield catalogue and enquiry website and should be
            reviewed and approved by {siteConfig.legalName} before final launch.
          </div>

          <div className="space-y-6 text-[16px] leading-[1.7] text-ink/90">
            <section className="space-y-2">
              <h2 className="text-[22px] font-semibold text-ink">
                1. Information We Collect
              </h2>
              <p className="text-muted">
                When you submit a contact message, product enquiry or quote
                request on this website, we collect the details you provide,
                such as your full name, mobile number, email address, company
                name, product category, product interest, quantity notes and any
                optional reference document details.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-[22px] font-semibold text-ink">
                2. How We Use Your Information
              </h2>
              <p className="text-muted">
                We use the submitted information solely to respond to your
                product enquiries, provide quotation assistance, confirm product
                availability and coordinate with our sales team regarding your
                project requirements.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-[22px] font-semibold text-ink">
                3. No Online Transactions
              </h2>
              <p className="text-muted">
                This website is an informational product showcase and enquiry
                platform. It does not process online payments, store payment
                card details or support customer checkout accounts.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-[22px] font-semibold text-ink">
                4. Contact for Privacy Questions
              </h2>
              <p className="text-muted">
                If you have questions about your submitted enquiry details, you
                can contact {siteConfig.legalName} at{" "}
                <a
                  href={contactConfig.emailHref}
                  className="font-semibold text-wakefield-green underline"
                >
                  {contactConfig.email}
                </a>{" "}
                or call{" "}
                <a
                  href={contactConfig.phoneHref}
                  className="font-semibold text-wakefield-green underline"
                >
                  {contactConfig.phoneDisplay}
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
