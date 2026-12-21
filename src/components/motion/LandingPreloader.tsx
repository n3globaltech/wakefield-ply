"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

function CounterDigit({ value }: { value: string }) {
  return (
    <span className="inline-flex h-[1em] overflow-hidden leading-none">
      <span
        className="flex flex-col transition-transform duration-150 ease-out"
        style={{ transform: `translateY(-${Number(value)}em)` }}
      >
        {Array.from({ length: 10 }, (_, digit) => (
          <span key={digit} className="h-[1em] shrink-0 leading-none">
            {digit}
          </span>
        ))}
      </span>
    </span>
  );
}

export function LandingPreloader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const navigation = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;

    if (shouldReduceMotion || navigation?.type !== "reload") {
      const readyFrame = requestAnimationFrame(() => {
        window.dispatchEvent(new Event("wakefield:landing-ready"));
      });
      return () => cancelAnimationFrame(readyFrame);
    }

    const startFrame = requestAnimationFrame(() => {
      setVisible(true);
    });
    const progressTimer = setInterval(() => {
      setProgress((current) => Math.min(current + 1, 100));
    }, 18);
    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 2000);
    const readyTimer = setTimeout(() => {
      window.dispatchEvent(new Event("wakefield:landing-ready"));
    }, 2550);

    return () => {
      cancelAnimationFrame(startFrame);
      clearInterval(progressTimer);
      clearTimeout(hideTimer);
      clearTimeout(readyTimer);
    };
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="wakefield-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-50 flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#222820] px-6 text-pure-white"
        >
          <div className="absolute inset-x-6 bottom-7 sm:inset-x-12 sm:bottom-10">
            <div className="flex items-end justify-between gap-4">
              <p className="text-[11px] font-medium tracking-[0.01em] text-pure-white/75 sm:text-[13px]">
                Page is Loading...
              </p>
              <div
                className="flex h-[1em] text-[42px] font-semibold leading-none tabular-nums tracking-[-0.07em] text-pure-white sm:text-[58px]"
                aria-label={`${progress} percent loaded`}
              >
                {String(progress).padStart(3, "0").split("").map((digit, index) => (
                  <CounterDigit key={index} value={digit} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
