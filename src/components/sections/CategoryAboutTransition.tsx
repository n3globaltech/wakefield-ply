"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { OrbitalCategories } from "@/components/sections/OrbitalCategories";
import { AboutFeatureSection } from "@/components/sections/AboutFeatureSection";

export function CategoryAboutTransition() {
  const aboutRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "start 0.3"],
  });
  // Finish the staggered card movement before the About panel starts entering.
  const categoryProgress = useTransform(scrollYProgress, [0, 0.7], [0, 1]);
  const aboutY = useTransform(scrollYProgress, [0, 0.7, 1], ["0vh", "49vh", "0vh"]);
  const washOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [0, 0, 0.48]);

  return (
    <div className="relative">
      <div className="sticky top-0 z-0 h-svh">
        <OrbitalCategories scrollProgress={categoryProgress} />
        <motion.div
          aria-hidden="true"
          style={{ opacity: washOpacity }}
          className="pointer-events-none absolute inset-0 z-10 bg-white/55 backdrop-blur-[3px]"
        />
      </div>
      <div ref={aboutRef} className="relative z-20">
        <motion.div style={{ y: aboutY }}>
          <AboutFeatureSection />
        </motion.div>
      </div>
    </div>
  );
}
