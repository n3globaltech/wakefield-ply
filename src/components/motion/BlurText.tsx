"use client";

import { motion, MotionConfig, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

type BlurTextProps = {
  text: string;
  trigger?: "load" | "view";
  delay?: number;
  stepDuration?: number;
  distance?: number;
  blur?: number;
  threshold?: number;
  startDelay?: number;
  className?: string;
};

/** Word-by-word blur and lift reveal for prominent page headings. */
export function BlurText({
  text,
  trigger = "view",
  delay = 75,
  stepDuration = 0.65,
  distance = 18,
  blur = 8,
  threshold = 0.15,
  startDelay = 0,
  className,
}: BlurTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const [started, setStarted] = useState(false);
  const isRevealed = started || Boolean(reduceMotion);
  const pieces = useMemo(() => text.split(/(\s+)/), [text]);

  useEffect(() => {
    if (started || reduceMotion) {
      setStarted(true);
      return;
    }

    if (trigger === "load") {
      const timer = window.setTimeout(() => setStarted(true), Math.max(0, startDelay));
      return () => window.clearTimeout(timer);
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -32px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduceMotion, started, startDelay, threshold, trigger]);

  let wordIndex = 0;

  return (
    <MotionConfig reducedMotion="user">
      <span ref={ref} className={className} aria-hidden="true">
        {pieces.map((piece, index) => {
          if (!piece.trim()) return <span key={`space-${index}`}>{piece}</span>;
          const rank = wordIndex++;
          return (
            <motion.span
              key={`word-${index}`}
              className="inline-block"
              initial={
                reduceMotion
                  ? false
                  : { y: distance, opacity: 0, filter: `blur(${blur}px)` }
              }
              animate={isRevealed ? { y: 0, opacity: 1, filter: "blur(0px)" } : { y: distance, opacity: 0, filter: `blur(${blur}px)` }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      duration: stepDuration,
                      delay: started ? (rank * delay) / 1000 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
            >
              {piece}
            </motion.span>
          );
        })}
      </span>
    </MotionConfig>
  );
}
