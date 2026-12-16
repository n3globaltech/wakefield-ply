"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

type ParallaxImageProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  parallaxAmount?: number;
};

/**
 * Combines a dramatic clip-path curtain reveal with noticeable scroll-linked
 * vertical parallax inside an overflow-hidden frame.
 */
export function ParallaxImage({
  children,
  className = "",
  delay = 0,
  parallaxAmount = 10,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${parallaxAmount}%`, `${parallaxAmount}%`]
  );

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ clipPath: "inset(45% 0% 0% 0%)", opacity: 0.15 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          duration: 1.0,
          delay,
          ease: [0.77, 0, 0.175, 1],
        }}
        className="h-full w-full"
      >
        <motion.div
          style={{ y }}
          className="h-full w-full scale-[1.22] will-change-transform"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
