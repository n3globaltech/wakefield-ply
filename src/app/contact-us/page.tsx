import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { contactConfig } from "@/config/contact";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { BlurText } from "@/components/motion/BlurText";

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
    <section className="min-h-[calc(100svh-72px)] border-b border-border-stone bg-[#f4f2ed] text-ink">
      <Container className="py-10 sm:py-14 lg:py-16">
        <h1
          aria-label="Let’s talk materials"
          className="mb-10 whitespace-nowrap text-[clamp(30px,8vw,136px)] font-extrabold uppercase leading-[0.84] tracking-[-0.085em] text-ink sm:mb-12"
        >
          <BlurText
            text="Let’s talk materials"
            trigger="load"
            delay={130}
            stepDuration={1.1}
            distance={24}
            blur={12}
            startDelay={120}
            className="block whitespace-nowrap"
          />
        </h1>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e8e4dc] lg:aspect-[4/5]">
              <Image
                src="/images/hero/interior-hero.jpg"
                alt="Warm wood finishes in a contemporary Wakefield interior"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </aside>

          <main className="lg:col-span-7">
            <ContactForm />
          </main>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-ink/20 pt-6 text-[13px] sm:grid-cols-3 sm:gap-8">
          <a
            href={contactConfig.emailHref}
            className="flex items-start gap-3 text-ink transition-colors hover:text-wakefield-green"
          >
            <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="break-all">{contactConfig.email}</span>
          </a>
          <a
            href={contactConfig.phoneHref}
            className="flex items-start gap-3 text-ink transition-colors hover:text-wakefield-green"
          >
            <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{contactConfig.phoneDisplay}</span>
          </a>
          <address className="flex items-start gap-3 not-italic leading-[1.6] text-ink">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{contactConfig.addressLines.join(", ")}</span>
          </address>
        </div>
      </Container>
    </section>
  );
}
