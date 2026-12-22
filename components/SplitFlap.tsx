"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface SplitFlapProps {
  items: string[];
  delay?: number;
  reduceMotion?: boolean;
}

export default function SplitFlap({
  items,
  delay = 0,
  reduceMotion = false,
}: SplitFlapProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 2600 + delay * 1000);
    return () => clearInterval(timer);
  }, [items.length, delay, reduceMotion]);

  const current = items[index];

  return (
    <span className="inline-block">
      <motion.span
        key={current}
        className="tabular-nums leading-none"
        initial={false}
        animate={reduceMotion ? {} : { opacity: 0 }}
        exit={reduceMotion ? undefined : { opacity: 0 }}
        transition={{ duration: 0.28, ease: "easeInOut" }}
        style={{ textShadow: "0 1px 0 rgba(16,185,129,0.18)" }}
      >
        {current}
      </motion.span>
    </span>
  );
}

// AnimatePresence wrapper at the call site so exit/enter replays per item.
// Import and wrap in your component:
//   import { AnimatePresence } from "framer-motion";
//   ...
//   <AnimatePresence>
//     <SplitFlap items={items} />
//   </AnimatePresence>
