"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

type ProductBackButtonProps = {
  fallbackHref: string;
  label?: string;
  mobileHeader?: boolean;
};

export function ProductBackButton({
  fallbackHref,
  label = "Back",
  mobileHeader = false,
}: ProductBackButtonProps) {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className={mobileHeader
        ? "inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink lg:hidden"
        : "inline-flex w-fit items-center gap-2 text-[12px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:text-ink"}
    >
      <ArrowLeft size={mobileHeader ? 20 : 14} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
