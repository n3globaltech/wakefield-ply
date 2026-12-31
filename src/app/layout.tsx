import type { Metadata } from "next";
import { Manrope, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import { siteConfig } from "@/config/site";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
import { CartProvider } from "@/components/cart/CartProvider";
import { FavouritesProvider } from "@/components/favourites/FavouritesProvider";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

// Keep share links on the production deployment until a custom domain is configured.
const shareBase = process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : siteConfig.url);
const shareImage = {
  url: new URL("/images/wakefield-ply-og.jpg", shareBase).href,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Wakefield Ply — Materials That Shape Better Spaces.",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Interior & Building Materials — Kannur, Kerala`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: shareBase,
    siteName: siteConfig.legalName,
    title: `${siteConfig.name} Ply — ${siteConfig.tagline}`,
    description: "Explore plywood, laminates, hardware and kitchen accessories from our showroom in Kannur, Kerala.",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSerifDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-warm-white text-ink">
        <MotionProvider>
          <CartProvider>
            <FavouritesProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[3px] focus:bg-wakefield-green focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-pure-white"
            >
              Skip to main content
            </a>
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            </FavouritesProvider>
          </CartProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
