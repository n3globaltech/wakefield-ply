"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

type ScrollFloatCardProps = {
  children: ReactNode;
  className?: string;
  initialRotate?: number;
  initialY?: number;
};

/**
 * Future Label /about scroll-driven float & tilt settle:
 * Subtle y-offset and tilt settle smoothly to 0 as the element enters center viewport.
 */
export function ScrollFloatCard({
  children,
  className = "",
  initialRotate = 2.5,
  initialY = 70,
}: ScrollFloatCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.45"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [initialY, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [initialRotate, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.4, 1]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ y, rotate, opacity }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
