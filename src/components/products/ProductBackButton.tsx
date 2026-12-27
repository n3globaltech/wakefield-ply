"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

type ProductBackButtonProps = {
  fallbackHref: string;
  label?: string;
};

export function ProductBackButton({
  fallbackHref,
  label = "Back",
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
      className="inline-flex w-fit items-center gap-2 text-[12px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:text-ink"
    >
      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
