import type { ReactNode } from "react";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { BlurText } from "@/components/motion/BlurText";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  tone?: "warm" | "green";
  children?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  tone = "warm",
  children,
}: PageHeroProps) {
  const isGreen = tone === "green";

  return (
    <section
      className={`border-b ${
        isGreen
          ? "border-deep-forest bg-deep-forest text-pure-white"
          : "border-border-stone bg-warm-white text-ink"
      }`}
    >
      <Container className="py-12 sm:py-16 lg:py-24">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumbs items={breadcrumbs} tone={isGreen ? "light" : "dark"} />
        )}
        <div className="max-w-3xl space-y-4">
          {eyebrow && (
            <EyebrowLabel tone={isGreen ? "light" : "green"}>
              {eyebrow}
            </EyebrowLabel>
          )}
          <h1 className="text-[32px] sm:text-[44px] lg:text-[56px] font-semibold tracking-[-0.025em] leading-[1.06]">
            <span className="sr-only">{title}</span>
            <BlurText text={title} trigger="view" delay={65} stepDuration={0.55} distance={16} blur={8} className="block" />
          </h1>
          {description && (
            <p
              className={`max-w-2xl text-[16px] sm:text-[18px] leading-[1.6] ${
                isGreen ? "text-pale-sage/90" : "text-muted"
              }`}
            >
              {description}
            </p>
          )}
          {children && <div className="pt-3">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
