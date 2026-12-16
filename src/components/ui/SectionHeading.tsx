import type { ReactNode } from "react";
import { EyebrowLabel } from "./EyebrowLabel";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2" | "h3";
  action?: ReactNode;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  as: Tag = "h2",
  action,
  className = "",
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <div
      className={`flex flex-col gap-4 ${
        align === "center"
          ? "items-center text-center mx-auto max-w-2xl"
          : "md:flex-row md:items-end md:justify-between"
      } ${className}`}
    >
      <div className={align === "center" ? "space-y-3" : "max-w-2xl space-y-3"}>
        {eyebrow && (
          <EyebrowLabel tone={isLight ? "light" : "green"}>
            {eyebrow}
          </EyebrowLabel>
        )}
        <Tag
          className={`font-semibold tracking-[-0.02em] leading-[1.1] ${
            Tag === "h1"
              ? "text-[34px] sm:text-[44px] lg:text-[56px]"
              : "text-[28px] sm:text-[34px] lg:text-[42px]"
          } ${isLight ? "text-pure-white" : "text-ink"}`}
        >
          {title}
        </Tag>
        {description && (
          <p
            className={`text-[15px] sm:text-[17px] leading-[1.6] ${
              isLight ? "text-pale-sage/90" : "text-muted"
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
