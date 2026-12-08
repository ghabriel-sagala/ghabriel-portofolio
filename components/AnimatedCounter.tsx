"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

/* Proof figures roll once, like an odometer, when the row comes on screen. */
export default function AnimatedCounter({
  target,
  suffix = "",
  duration = 0.9,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotionPreference();
  const digits = String(target).split("");
  const rolls = isInView && !reduceMotion;

  return (
    <span
      ref={ref}
      className={`inline-flex items-baseline tabular-nums ${className}`}
    >
      {digits.map((digit, index) => (
        <span
          key={`${digit}-${index}`}
          className="relative block h-[1em] overflow-hidden"
          style={{ width: "0.62em" }}
        >
          <motion.span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 flex flex-col"
            initial={false}
            animate={
              rolls
                ? { y: [`0%`, `${-Number(digit) * 10}%`] }
                : { y: `${-Number(digit) * 10}%` }
            }
            transition={{
              duration: reduceMotion ? 0 : duration,
              delay: reduceMotion ? 0 : index * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {Array.from({ length: 10 }, (_, number) => (
              <span
                key={number}
                className="flex h-[1em] items-center justify-center leading-none"
              >
                {number}
              </span>
            ))}
          </motion.span>
        </span>
      ))}
      {suffix && <span aria-hidden="true">{suffix}</span>}
      <span className="sr-only">
        {target}
        {suffix}
      </span>
    </span>
  );
}
