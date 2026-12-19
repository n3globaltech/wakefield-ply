import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlurText } from "@/components/motion/BlurText";

export function ProductCollectionHeading() {
  return (
    <div className="relative left-1/2 flex w-screen -translate-x-1/2 flex-col gap-5 border-b border-border-stone px-5 pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:px-8 lg:px-14">
      <h2 aria-label="Products" className="shrink-0 whitespace-nowrap text-[clamp(54px,9vw,148px)] font-black uppercase leading-[0.78] tracking-[-0.08em] text-ink">
        <span className="sr-only">Products</span>
        <BlurText text="Products" trigger="view" delay={80} stepDuration={0.7} distance={24} blur={11} className="block" />
      </h2>
      <Link
        href="/products"
        className="inline-flex min-h-10 shrink-0 items-center gap-2 text-[13px] font-medium text-wakefield-green transition-colors hover:text-deep-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wakefield-green sm:text-[14px]"
      >
        Explore all products
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
