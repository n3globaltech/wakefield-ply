import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { legalLinks, mainNavLinks } from "@/data/navigation";
import { contactConfig } from "@/config/contact";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="relative z-30 overflow-hidden bg-warm-white text-ink">
      <div className="px-5 pt-16 sm:px-8 sm:pt-20 lg:px-10 lg:pt-24">
        <div className="mx-auto w-full md:w-[76%]">
          <h2 className="max-w-[24rem] text-[20px] font-semibold leading-[1.2] tracking-[-0.035em] sm:text-[22px]">
            Get updates and product news in your inbox
          </h2>
          <form
            action={`mailto:${contactConfig.email}`}
            method="post"
            encType="text/plain"
            className="mt-5 flex h-14 max-w-[360px] items-center border border-ink/20 px-4 focus-within:border-ink"
          >
            <label className="sr-only" htmlFor="footer-email">Email address</label>
            <input
              id="footer-email"
              name="Email address"
              type="email"
              required
              placeholder="Email Address"
              className="min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:text-ink/45"
            />
            <button type="submit" aria-label="Send email address" className="text-wakefield-green transition-transform hover:translate-x-0.5 hover:-translate-y-0.5">
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </form>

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
