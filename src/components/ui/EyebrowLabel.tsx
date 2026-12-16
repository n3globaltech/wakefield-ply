import type { ReactNode } from "react";

type EyebrowLabelProps = {
  children: ReactNode;
  tone?: "dark" | "light" | "green";
  className?: string;
};

export function EyebrowLabel({
  children,
  tone = "green",
  className = "",
}: EyebrowLabelProps) {
  const colorClass =
    tone === "light"
      ? "text-pale-sage"
      : tone === "dark"
        ? "text-muted"
        : "text-wakefield-green";

  return (
    <p
      className={`text-[11px] sm:text-xs font-semibold uppercase tracking-[0.13em] leading-[1.3] ${colorClass} ${className}`}
    >
      {children}
    </p>
  );
}
