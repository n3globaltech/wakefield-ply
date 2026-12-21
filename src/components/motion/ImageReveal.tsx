"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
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
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.12 });

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialClip =
    direction === "left"
      ? "inset(0% 100% 0% 0%)"
      : "inset(100% 0% 0% 0%)";

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ clipPath: initialClip, opacity: 0.2, scale: 1.15 }}
        animate={isInView
          ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }
          : { clipPath: initialClip, opacity: 0.2, scale: 1.15 }}
        transition={{
          duration: 1.05,
          delay,
          ease: [0.77, 0, 0.175, 1],
        }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
