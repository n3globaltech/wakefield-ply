"use client";

import { motion, useReducedMotion } from "motion/react";

type HairlineDividerProps = {
  className?: string;
  delay?: number;
  tone?: "stone" | "green" | "light";
};

export function HairlineDivider({
  className = "",
  delay = 0,
  tone = "stone",
}: HairlineDividerProps) {
  const shouldReduceMotion = useReducedMotion();

  const colorClass =
    tone === "green"
      ? "bg-wakefield-green/35"
      : tone === "light"
        ? "bg-pure-white/20"
        : "bg-border-stone";

  if (shouldReduceMotion) {
    return <div aria-hidden="true" className={`h-px w-full ${colorClass} ${className}`} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.89, -0.03, 0.36, 0.95],
      }}
      className={`h-px w-full origin-left ${colorClass} ${className}`}
    />
  );
}
