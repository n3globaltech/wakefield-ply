"use client";

import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

type FounderMessageProps = {
  name?: string;
  portrait?: string;
  quote?: string;
};

export function FounderMessage({
  name = "Syed Waqif Abid",
  portrait = "/images/founder-portrait-close.webp",
  quote,
}: FounderMessageProps) {
  const textRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(textRef, { amount: 0.2 });
  const reduceMotion = useReducedMotion();
  const textAnimation = {
    hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  };
  const textTransition = {
    duration: reduceMotion ? 0 : 0.55,
    ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  };

  return (
    <section className="grid bg-[#f8f9f7] text-[#14231c] lg:grid-cols-2">
      <div className="flex items-center px-6 py-14 sm:px-12 sm:py-20 lg:justify-end lg:py-24 lg:pl-[max(3rem,12vw)] lg:pr-12 xl:pr-20">
        <div ref={textRef} className="relative isolate w-full max-w-[490px] lg:translate-y-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-5 -top-12 -z-10 select-none font-serif text-[130px] leading-none text-[#126344]/10 blur-[4px] sm:-left-10 sm:-top-16 sm:text-[190px]"
          >
            “
          </span>
          <motion.h2
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion || isInView ? "visible" : "hidden"}
            variants={textAnimation}
            transition={textTransition}
            className="text-[34px] font-medium leading-[1.13] tracking-[-0.045em] sm:text-[40px] lg:[text-indent:2.5rem] xl:text-[44px]"
          >
            Our vision has always been simple,{" "}
            <span className="text-[#126344]">to bring lasting quality to every space.</span>
          </motion.h2>
          <div className="mt-10 h-px w-14 bg-[#a9b9ae] sm:mt-14" />
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion || isInView ? "visible" : "hidden"}
            variants={textAnimation}
            transition={{ ...textTransition, delay: reduceMotion ? 0 : 0.1 }}
            className="mt-5 space-y-4 text-[15px] leading-[1.7] text-[#29382f]"
          >
            <p>
              {quote || "We believe lasting quality begins with the materials we choose and the care we put into every finish."}
            </p>
            {!quote && (
              <p>
                From skilled craftsmanship to modern machinery, we work to create durable plywood and interior solutions for homes and commercial spaces.
              </p>
            )}
          </motion.div>
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion || isInView ? "visible" : "hidden"}
            variants={textAnimation}
            transition={{ ...textTransition, delay: reduceMotion ? 0 : 0.2 }}
            className="mt-10 text-[15px] leading-6 sm:mt-14"
          >
            <p className="font-semibold">{name || "Wakefield Plywoods"}</p>
            <p className="text-[#526459]">{quote ? "Founder’s message" : "Proposed founder’s message"}</p>
          </motion.div>
        </div>
      </div>
      <div className="group relative min-h-[390px] overflow-hidden bg-[#e8ebe8] sm:min-h-[500px] lg:min-h-[620px]">
        <motion.div
          className="absolute inset-x-0 top-[14%] bottom-0"
          initial={reduceMotion ? false : { opacity: 0, y: 24, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ amount: 0.2 }}
          transition={textTransition}
        >
          <Image
            src={portrait}
            alt={name ? `Portrait of ${name}` : "Supplied portrait"}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="origin-top scale-[1.24] object-contain object-bottom grayscale transition-[filter] duration-500 group-hover:grayscale-0 motion-reduce:transition-none"
          />
        </motion.div>
      </div>
    </section>
  );
}
