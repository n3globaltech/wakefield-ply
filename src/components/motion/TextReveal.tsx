"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type TextRevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

/**
 * Editorial masked text reveal inspired by Future Label's entrance choreography.
 * Clips text cleanly along its baseline and glides upward with a decelerating quintic curve.
 */
export function TextReveal({
  children,
  delay = 0,
  className = "",
}: TextRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "105%", opacity: 0.001 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          duration: 0.85,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
