"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

type ClientItem = {
  number: string;
  name: string;
  logoSrc?: string;
  renderSvg?: () => React.ReactNode;
};

function ZInterioLogo() {
  return (
    <svg viewBox="0 0 260 110" className="h-28 w-full max-w-[230px] sm:h-32" fill="none" stroke="currentColor" aria-label="Z Interio">
      <rect x="8" y="14" width="244" height="56" rx="6" strokeWidth="3.5" />
      <text
        x="130"
        y="53"
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        fontSize="30"
        fontWeight="700"
        letterSpacing="5.5"
      >
        Z INTERIO
      </text>
      <text
        x="130"
        y="90"
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        fontSize="10"
        fontWeight="500"
        letterSpacing="1.8"
        opacity="0.85"
      >
        VALAPATTANAM, KANNUR
      </text>
    </svg>
  );
}

function VictoryInterioLogo() {
  return (
    <svg viewBox="0 0 240 120" className="h-28 w-full max-w-[210px] sm:h-32" fill="currentColor" aria-label="Victory Interio">
      <path d="M94 18h12l14 32 14-32h12l-20 46h-12L94 18Z" />
      <path d="M113 18h14l-7 16-7-16Z" opacity="0.5" />
      <text x="120" y="88" textAnchor="middle" fontSize="22" fontWeight="700" letterSpacing="4">
        VICTORY
      </text>
      <text x="120" y="106" textAnchor="middle" fontSize="11" fontWeight="500" letterSpacing="4.5" opacity="0.85">
        INTERIO
      </text>
    </svg>
  );
}

const clients: ClientItem[] = [
  { number: "01", name: "Sunitha Furniture", logoSrc: "/logos/clients/sunitha-furniture.webp" },
  { number: "02", name: "Z Interio", renderSvg: ZInterioLogo },
  { number: "03", name: "Victory Interio", renderSvg: VictoryInterioLogo },
  { number: "04", name: "Rhythm", logoSrc: "/logos/clients/rhythm.webp" },
  { number: "05", name: "Glory Constructions", logoSrc: "/logos/clients/glory-constructions.webp" },
  { number: "06", name: "Zero Edge", logoSrc: "/logos/clients/zero-edge.webp" },
  { number: "07", name: "Greens Interiors", logoSrc: "/logos/clients/greens-interiors.webp" },
];

function FourPointStar() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7 shrink-0 text-pure-white/90 sm:h-9 sm:w-9"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
    </svg>
  );
}

export function OurClientsSection() {
  const reduceMotion = useReducedMotion();

  const marqueeItems = [
    "Our clients",
    "Partnerships",
    "Collaborations",
    "Our clients",
    "Partnerships",
    "Collaborations",
  ];

  return (
    <section
      aria-label="Our Clients and Partnerships"
      className="overflow-hidden bg-deep-forest py-16 text-pure-white sm:py-24 lg:py-28"
    >
      {/* Continuous Marquee Heading (Etica Design proportions) */}
      <div className="relative flex w-full overflow-hidden pb-12 sm:pb-16">
        <motion.div
          animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 26, ease: "linear", repeat: Infinity }}
          className="flex shrink-0 items-center gap-8 whitespace-nowrap sm:gap-12"
        >
          {[...marqueeItems, ...marqueeItems].map((label, idx) => (
            <div key={idx} className="flex items-center gap-8 sm:gap-12">
              <span className="text-[clamp(40px,6vw,84px)] font-medium leading-none tracking-[-0.045em] text-pure-white">
                {label}
              </span>
              <FourPointStar />
            </div>
          ))}
        </motion.div>
      </div>

      {/* 4-Column Large Numbered Client Grid */}
      <div className="mx-auto max-w-[1600px] px-2 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-2 sm:gap-5 lg:grid-cols-4">
          {clients.map((client, index) => (
            <motion.div
              key={client.number}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: (index % 4) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex aspect-[1.38/1] min-h-[135px] items-center justify-center overflow-hidden border border-pure-white/10 bg-pure-white/[0.045] p-1.5 text-pure-white/80 transition-all duration-300 hover:border-pure-white/25 hover:bg-pure-white/[0.09] hover:text-pure-white sm:min-h-[245px] sm:p-7"
            >
              <span className="absolute right-2.5 top-2 text-[10px] font-medium tabular-nums text-pure-white/40 transition-colors group-hover:text-pure-white/80 sm:right-5 sm:top-4 sm:text-[11px]">
                {client.number}
              </span>

              {client.logoSrc ? (
                <div className="relative h-14 w-[78%] transition-transform duration-300 group-hover:scale-[1.04] sm:h-32 sm:w-[74%]">
                  <Image
                    src={client.logoSrc}
                    alt={client.name}
                    fill
                    sizes="(min-width: 1024px) 20vw, 45vw"
                    className="object-contain opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
              ) : (
                <div className="flex w-full scale-[0.82] items-center justify-center transition-transform duration-300 group-hover:scale-[0.86] sm:scale-100 sm:group-hover:scale-[1.04]">
                  {client.renderSvg?.()}
                </div>
              )}
            </motion.div>
          ))}

          {/* 08: Symmetrical Partnership CTA Card */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="/contact-us"
              className="group relative flex aspect-[1.38/1] h-full min-h-[135px] flex-col items-center justify-center overflow-hidden border border-pure-white/10 bg-pure-white/[0.045] p-1.5 text-center transition-all duration-300 hover:border-pure-white/30 hover:bg-pure-white/[0.09] sm:min-h-[245px] sm:p-7"
            >
              <span className="absolute right-2.5 top-2 text-[10px] font-medium tabular-nums text-pure-white/40 transition-colors group-hover:text-pure-white/80 sm:right-5 sm:top-4 sm:text-[11px]">
                08
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-pure-white/30 text-pure-white/85 transition-transform duration-300 group-hover:scale-110 group-hover:border-pure-white group-hover:text-pure-white sm:h-12 sm:w-12">
                <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              </span>
              <span className="mt-2.5 text-[14px] font-medium tracking-[-0.02em] text-pure-white/90 group-hover:text-pure-white sm:mt-4 sm:text-[17px]">
                Partner With Us
              </span>
              <span className="mt-0.5 text-[9px] uppercase tracking-[0.1em] text-pure-white/55 sm:mt-1 sm:text-[11px]">
                Trade &amp; Studio Enquiries
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
