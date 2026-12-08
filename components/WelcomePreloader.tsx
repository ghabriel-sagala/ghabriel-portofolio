"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

const INTRO_DURATION = 1400;
const EXIT_DURATION = 400;

/* Bespoke welcome intro: typography reveal with progress counter,
   then curtain wipe to the hero. Plays once per session. */
export default function WelcomePreloader() {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const reduceMotion = useReducedMotionPreference();

  useEffect(() => {
    if (reduceMotion) {
      setIsVisible(false);
      return;
    }

    const startTime = performance.now();
    const tick = () => {
      const elapsed = performance.now() - startTime;
      const pct = Math.min(elapsed / INTRO_DURATION, 1);
      setProgress(pct);

      if (pct < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => setIsVisible(false), EXIT_DURATION);
      }
    };

    requestAnimationFrame(tick);
    return () => {};
  }, [reduceMotion]);

  useEffect(() => {
    if (!isVisible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : EXIT_DURATION / 1000, ease: "easeOut" }}
          className="fixed inset-0 z-[9999] flex min-h-dvh items-center justify-center bg-obsidian px-6"
          style={{
            background: `
              radial-gradient(ellipse 80% 60% at 50% 40%, rgba(212, 168, 83, 0.06) 0%, transparent 60%),
              radial-gradient(ellipse 60% 50% at 70% 70%, rgba(58, 140, 110, 0.04) 0%, transparent 60%),
              var(--color-obsidian)
            `,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
            className="relative flex flex-col items-center text-center"
          >
            {/* Thin decorative line */}
            <motion.div
              className="h-px w-16 bg-emerald"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.4, delay: 0.1, ease: "easeOut" }}
            />

            {/* Welcome typography */}
            <motion.p
              className="mt-6 display text-[clamp(2.5rem,8vw,4.5rem)] leading-[0.95] tracking-[-0.04em] text-ink"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.6, delay: 0.15, ease: "easeOut" }}
            >
              Welcome
            </motion.p>

            <p
              className="mt-3 text-jakarta text-base leading-relaxed text-emerald-soft tracking-wide"
              style={{ opacity: reduceMotion ? 1 : 0, transform: reduceMotion ? "none" : "translateY(8px)", transition: "opacity 0.4s ease-out 0.3s, transform 0.4s ease-out 0.3s" }}
            >
              to my portfolio
            </p>

            {/* Progress bar */}
            <motion.div
              className="mt-10 w-48 overflow-hidden rounded-full bg-surface"
              style={{ height: "2px" }}
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduceMotion ? 0 : 1.4, ease: "linear" }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-emerald to-emerald"
                style={{ scaleX: progress, transformOrigin: "left" }}
              />
            </motion.div>

            {/* Name tag */}
            <motion.p
              className="mt-8 font-mono text-[13px] tracking-wider text-ink/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.4, delay: 0.5, ease: "easeOut" }}
            >
              Ghabriel Theo P. S.
            </motion.p>

            <p
              className="font-mono text-[11px] tracking-wider text-ink/30"
              style={{ opacity: reduceMotion ? 1 : 0, transform: reduceMotion ? "none" : "translateY(6px)", transition: "opacity 0.4s ease-out 0.55s, transform 0.4s ease-out 0.55s" }}
            >
              Software Engineer &bull; Malang, Indonesia
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
