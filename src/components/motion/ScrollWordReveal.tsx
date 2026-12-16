"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

type WordProps = {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
};

function ScrollWord({ word, progress, range }: WordProps) {
  const opacity = useTransform(progress, range, [0.45, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {word}
    </motion.span>
  );
}

type ScrollWordRevealProps = {
  text: string;
  className?: string;
};

/**
 * Future Label /about signature word-by-word scroll illumination.
 * Words start muted and illuminate cleanly as the reader scrolls through the statement.
 */
export function ScrollWordReveal({
  text,
  className = "",
}: ScrollWordRevealProps) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  const words = text.trim().split(/\s+/);

  if (shouldReduceMotion) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, (index + 1.4) / words.length);
        return (
          <span key={`${word}-${index}`}>
            <ScrollWord
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
            />
            {index < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </p>
  );
}
