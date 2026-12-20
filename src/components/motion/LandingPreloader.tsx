"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const INTRO_SEEN_KEY = "wakefield-landing-intro-seen";
let introCompletedInMemory = false;

function hasSeenIntro() {
  try {
    return sessionStorage.getItem(INTRO_SEEN_KEY) === "1" || introCompletedInMemory;
  } catch {
    return introCompletedInMemory;
  }
}

function markIntroSeen() {
  introCompletedInMemory = true;
  try {
    sessionStorage.setItem(INTRO_SEEN_KEY, "1");
  } catch {
    // The in-memory flag covers navigation when storage is unavailable.
  }
}

export function LandingPreloader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (hasSeenIntro()) {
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
    }, 14);
    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 1550);
    const readyTimer = setTimeout(() => {
      markIntroSeen();
      window.dispatchEvent(new Event("wakefield:landing-ready"));
    }, 2100);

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
          className="fixed inset-0 z-50 flex h-[100dvh] w-full items-center justify-center bg-pure-white px-6 text-ink"
        >
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src="/logos/wakefield-logo.png"
                alt="Wakefield Ply"
                width={1660}
                height={510}
                className="h-auto w-[156px]"
              />
            </motion.div>
          </div>

          <div className="absolute inset-x-6 bottom-8 sm:inset-x-12 sm:bottom-12">
            <p className="mb-7 text-center text-[12px] font-medium tabular-nums tracking-[-0.02em] text-ink/70">
              {progress}%
            </p>
            <div className="h-[2px] w-full overflow-hidden bg-ink/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-wakefield-green"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
