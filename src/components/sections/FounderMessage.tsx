"use client";

import Image from "next/image";
import { motion, type MotionStyle, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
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
  const textRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ["start 85%", "start 32%"],
  });
  const grayscale = useTransform(scrollYProgress, [0, 1], [1, 0]);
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
    <section ref={textRef} className="grid bg-[#e8ebe8] text-[#14231c] lg:grid-cols-2 lg:bg-[#f8f9f7]">
      <div className="contents lg:flex lg:items-center lg:justify-end lg:py-24 lg:pl-[max(3rem,12vw)] lg:pr-12 xl:pr-20">
        <div className="contents lg:block lg:w-full lg:max-w-[490px] lg:translate-y-8">
          <div className="relative isolate order-1 px-6 pt-14 pb-2 sm:px-12 lg:order-none lg:px-0 lg:pt-0 lg:pb-0">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-1 top-0 -z-10 select-none font-serif text-[130px] leading-none text-[#126344]/20 blur-[3px] sm:text-[190px] lg:-left-10 lg:-top-16"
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
          </div>
          <div className="relative isolate hidden lg:block lg:order-none">
          <div className="mt-4 h-px w-14 bg-[#a9b9ae] lg:mt-10 xl:mt-14" />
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
            <p className="font-semibold">- {name || "Wakefield Plywoods"}</p>
            <p className="text-[#526459]">Founder, Wakefield</p>
          </motion.div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -bottom-12 -z-10 select-none font-serif text-[150px] leading-none text-[#126344]/20 blur-[3px]"
          >
            ”
          </span>
          </div>
        </div>
      </div>
      <motion.div
        ref={portraitRef}
        style={{ "--portrait-grayscale": grayscale } as MotionStyle}
        className="founder-portrait-group group relative order-2 min-h-[520px] overflow-hidden bg-[#e8ebe8] sm:min-h-[580px] lg:order-none lg:min-h-[620px]"
      >
        <motion.div
          className="absolute inset-x-0 top-0 bottom-0 lg:top-[14%]"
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
            className="founder-portrait origin-top object-contain object-bottom lg:transition-[filter] lg:duration-500 motion-reduce:transition-none lg:scale-[1.24]"
          />
        </motion.div>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ amount: 0.2 }}
          transition={textTransition}
          className="absolute isolate inset-x-4 bottom-4 rounded-[4px] bg-black/70 px-5 py-5 text-white sm:inset-x-8 sm:bottom-8 sm:px-8 sm:py-7 lg:hidden"
        >
          <div className="space-y-3 text-[15px] leading-[1.6]">
            <p>{quote || "We believe quality begins with the materials we choose and the care we put into every finish."}</p>
          </div>
          <div className="mt-4 text-[14px] leading-5">
            <p className="font-semibold">- {name}</p>
            <p className="text-white/75">Founder, Wakefield</p>
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-0 -z-10 select-none font-serif text-[80px] leading-none text-white/25 blur-[2px]"
          >
            ”
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
