"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type ImageRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left";
};

/**
 * Gallery-grade clip-path curtain reveal with synchronized scale settle.
 */
export function ImageReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: ImageRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialClip =
    direction === "left"
      ? "inset(0% 100% 0% 0%)"
      : "inset(100% 0% 0% 0%)";

  return (
    <motion.div
      initial={{ clipPath: initialClip, opacity: 0.2 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.95,
        delay,
        ease: [0.77, 0, 0.175, 1],
      }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          duration: 1.25,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
