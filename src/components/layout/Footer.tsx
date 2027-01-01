import Link from "next/link";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { legalLinks, mainNavLinks } from "@/data/navigation";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="relative z-30 overflow-hidden bg-warm-white text-ink">
      <div className="px-5 pt-16 sm:px-8 sm:pt-20 lg:px-10 lg:pt-24">
        <div className="mx-auto w-full md:w-[76%]">
          <h2 className="max-w-[24rem] text-[20px] font-semibold leading-[1.2] tracking-[-0.035em] sm:text-[22px]">
            Ask us about our products
          </h2>
          <WhatsAppButton className="mt-5" label="Chat on WhatsApp" />

          <div className="mt-6">
            <SocialLinks />
          </div>

          <nav aria-label="Footer navigation" className="relative z-10 mt-16 grid grid-cols-2 gap-x-5 gap-y-4 text-[13px] font-medium sm:grid-cols-4 sm:items-center">
            <p>© 2026 Wakefield Ply</p>
            <div className="flex flex-wrap gap-x-1">
              {legalLinks.map((item, index) => (
                <span key={item.href}>
                  {index > 0 && ", "}
                  <Link href={item.href} className="transition-opacity hover:opacity-60">{item.label}</Link>
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-1">
              {mainNavLinks.filter((item) => ["/products", "/brands"].includes(item.href)).map((item, index) => (
                <span key={item.href}>
                  {index > 0 && ", "}
                  <Link href={item.href} className="transition-opacity hover:opacity-60">{item.label}</Link>
                </span>
              ))}
            </div>
            <div className="sm:text-right">
              <Link href="/about-us" className="transition-opacity hover:opacity-60">About</Link>
              {", "}
              <Link href="/contact-us" className="transition-opacity hover:opacity-60">Contact</Link>
              {", "}
              <Link href="/video-gallery" className="transition-opacity hover:opacity-60">Video Gallery</Link>
            </div>
          </nav>
        </div>

        <div
          className="pointer-events-none mt-14 block whitespace-nowrap text-center text-[22vw] font-semibold leading-[0.78] tracking-[-0.085em] sm:mt-20"
        >
          Wakefield<span className="ml-[0.02em] align-top text-[0.15em] tracking-normal">®</span>
        </div>
      </div>
    </footer>
  );
}
