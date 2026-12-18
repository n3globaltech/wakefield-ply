"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OrbitalCategories } from "@/components/sections/OrbitalCategories";
import { AboutFeatureSection } from "@/components/sections/AboutFeatureSection";

export function CategoryAboutTransition() {
  const transitionRef = useRef<HTMLDivElement | null>(null);
  const aboutRef = useRef<HTMLDivElement | null>(null);
  const aboutContentRef = useRef<HTMLDivElement | null>(null);
  const washRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const root = transitionRef.current;
    const about = aboutRef.current;
    const aboutContent = aboutContentRef.current;
    const wash = washRef.current;
    if (!root || !about || !aboutContent || !wash || reduceMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const cards = gsap.utils.toArray<HTMLElement>("[data-category-card]", root);
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: about,
          start: "top bottom",
          end: "top 30%",
          // Lenis already eases the scroll position; direct scrubbing avoids stacking lag.
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      const cardFinish = 0.72;
      cards.forEach((card, index) => {
        const start = Math.min(index * 0.065, cardFinish - 0.1);
        const duration = cardFinish - start;
        const entryDistance = 90 * (duration / cardFinish);
        timeline.fromTo(
          card,
          { y: entryDistance },
          { y: 0, duration, ease: "none" },
          start,
        );
      });

      timeline
        .fromTo(
          aboutContent,
          { y: "49vh" },
          { y: "0vh", duration: 0.28, ease: "none" },
          cardFinish,
        )
        .fromTo(
          wash,
          { opacity: 0 },
          { opacity: 0.48, duration: 0.28, ease: "none" },
          cardFinish,
        );
    }, root);

    return () => context.revert();
  }, [reduceMotion]);

  return (
    <div ref={transitionRef} className="relative">
      <div className="sticky top-0 z-0 h-svh">
        <OrbitalCategories />
        <div
          ref={washRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-white/55 opacity-0 backdrop-blur-[3px]"
        />
      </div>
      <div ref={aboutRef} className="relative z-20">
        <div ref={aboutContentRef}>
          <AboutFeatureSection />
        </div>
      </div>
    </div>
  );
}
