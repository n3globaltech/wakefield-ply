import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { HairlineDivider } from "@/components/motion/HairlineDivider";
import { contactConfig } from "@/config/contact";

type CTASectionProps = {
  eyebrow?: string;
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CTASection({
  eyebrow = "PROJECT & PRODUCT ENQUIRIES",
  heading = "Get in Touch",
  description = "Share your product requirements with our team. We’ll help you explore the available options and provide the information you need.",
  primaryLabel = "Request a Quote",
  primaryHref = "/request-a-quote",
  secondaryLabel = "Contact Us",
  secondaryHref = "/contact-us",
}: CTASectionProps) {
  return (
    <section className="bg-wakefield-green text-pure-white">
      <Container className="py-16 sm:py-24 lg:py-32">
        <div className="space-y-8">
          <HairlineDivider tone="light" />

          <div className="flex flex-col gap-8 pt-2 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <SectionReveal>
                <EyebrowLabel tone="light">{eyebrow}</EyebrowLabel>
              </SectionReveal>
              <TextReveal delay={0.08}>
                <h2 className="text-[32px] sm:text-[42px] lg:text-[54px] font-semibold tracking-[-0.025em] leading-[1.06] text-pure-white">
                  {heading}
                </h2>
              </TextReveal>
              <SectionReveal delay={0.16}>
                <p className="text-[16px] sm:text-[18px] leading-[1.6] text-pale-sage/90">
                  {description}
                </p>
              </SectionReveal>
              <SectionReveal delay={0.2} className="flex flex-col gap-2 text-[14px] sm:flex-row sm:gap-6">
                <a className="w-fit transition-colors hover:text-pale-sage" href={contactConfig.phoneHref}>
                  {contactConfig.phoneDisplay}
                </a>
                <a className="w-fit transition-colors hover:text-pale-sage" href={contactConfig.emailHref}>
                  {contactConfig.email}
                </a>
              </SectionReveal>
            </div>

            <SectionReveal
              delay={0.22}
              className="flex flex-col sm:flex-row gap-3.5 shrink-0"
            >
              <Button
                href={primaryHref}
                variant="secondary"
                size="lg"
                withArrow
                className="bg-pure-white text-ink border-pure-white hover:bg-pale-sage"
              >
                {primaryLabel}
              </Button>
              <Button href={secondaryHref} variant="outline-light" size="lg">
                {secondaryLabel}
              </Button>
            </SectionReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
