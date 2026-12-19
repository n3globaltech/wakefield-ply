"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type FoldSendProps = {
  onSend: () => Promise<void>;
  onSuccess?: () => void;
  onError?: (error: unknown) => void;
  disabled?: boolean;
  label?: string;
  pendingLabel?: string;
  successLabel?: string;
  retryLabel?: string;
};

type SendStage = "ready" | "fold" | "wait" | "fly" | "done" | "error";

const planePath =
  "M4 12 Q2 11 4 10.4 L26 3.8 Q29 3 28 6 L21 28 Q20.4 30 19.3 28 L14 18 Q13.8 17.5 13.2 17.2 Z";
const foldedPath =
  "M4 9 Q2 7 5 7.4 L29 11 Q31 11.4 29 13 L9 27 Q7 28 8 26 L11 16 Q11.2 15.4 10.5 15 Z";
const ease = [0.22, 1, 0.36, 1] as const;

const wait = (duration: number) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, duration));

export const FoldSend = forwardRef<HTMLButtonElement, FoldSendProps>(function FoldSend(
  {
    onSend,
    onSuccess,
    onError,
    disabled = false,
    label = "Submit enquiry",
    pendingLabel = "Sending",
    successLabel = "Sent",
    retryLabel = "Try again",
  },
  ref,
) {
  const reduceMotion = useReducedMotion();
  const [stage, setStage] = useState<SendStage>("ready");
  const lock = useRef(false);
  const resetTimer = useRef<number | undefined>(undefined);
  const pending = stage === "fold" || stage === "wait" || stage === "fly";
  const text =
    stage === "done"
      ? successLabel
      : stage === "error"
        ? retryLabel
        : pending
          ? pendingLabel
          : label;

  useEffect(
    () => () => {
      if (resetTimer.current !== undefined) {
        window.clearTimeout(resetTimer.current);
      }
    },
    [],
  );

  const send = async () => {
    if (disabled || lock.current || stage === "done") return;
    lock.current = true;
    setStage("fold");

    try {
      if (!reduceMotion) await wait(440);
      setStage("wait");
      await onSend();
      setStage("fly");
      if (!reduceMotion) await wait(560);
      setStage("done");
      onSuccess?.();
      resetTimer.current = window.setTimeout(() => {
        setStage("ready");
        lock.current = false;
      }, 1700);
    } catch (error) {
      setStage("error");
      lock.current = false;
      onError?.(error);
    }
  };

  return (
    <motion.button
      ref={ref}
      type="submit"
      onClick={(event) => {
        event.preventDefault();
        void send();
      }}
      disabled={disabled || pending || stage === "done"}
      aria-label={text}
      aria-busy={pending}
      className="fold-send-button"
      whileTap={disabled || pending || reduceMotion ? undefined : { scale: 0.97 }}
      transition={{ scale: { type: "spring", stiffness: 520, damping: 27 } }}
    >
      <motion.span
        aria-hidden="true"
        className="fold-send-button__plane"
        animate={
          stage === "fly" && !reduceMotion
            ? { x: 96, y: -42, rotate: -38, scale: 0.6, opacity: 0 }
            : stage === "fold" && !reduceMotion
              ? { rotate: -8, scale: 0.86 }
              : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }
        }
        transition={{ duration: stage === "fly" ? 0.56 : 0.44, ease }}
      >
        <motion.svg viewBox="0 0 32 32" fill="none" className="h-5 w-5">
          <motion.path
            d={planePath}
            fill="currentColor"
            animate={{ d: stage === "fold" ? foldedPath : planePath }}
            transition={{ duration: 0.44, ease: "easeInOut" }}
          />
        </motion.svg>
      </motion.span>
      <motion.span
        className="fold-send-button__label"
        animate={{ opacity: pending ? 0.65 : 1, x: pending ? 4 : 0 }}
        transition={{ duration: 0.22, ease }}
      >
        {text}
      </motion.span>
      <span className="sr-only" role="status">
        {pending ? pendingLabel : stage === "done" ? successLabel : stage === "error" ? "Send failed" : ""}
      </span>
    </motion.button>
  );
});
