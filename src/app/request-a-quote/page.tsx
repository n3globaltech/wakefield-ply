import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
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
      <section className="bg-pure-white">
        <Container className="py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Quote Form */}
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-[4px] border border-border-stone bg-warm-white p-8 text-[15px] text-muted">
                    Loading quote options…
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
                      We reply on WhatsApp with product information and your quote.
                    </span>
                  </li>
                </ol>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
