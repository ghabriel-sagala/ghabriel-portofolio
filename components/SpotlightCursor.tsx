"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface SpotlightCursorProps {
  spotRef: React.RefObject<{ x: number; y: number }>;
  reduceMotion?: boolean;
}

export default function SpotlightCursor({
  spotRef,
  reduceMotion = false,
}: SpotlightCursorProps) {
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduceMotion) return;
    const el = elRef.current;
    if (!el) return;
    const host = document.getElementById("spotlight-cursor-host");
    const loop = () => {
      const p = spotRef.current;
      if (!p || !host) return;
      el.style.transform = `translate(-50%, -50%) translate(${p.x}px, ${p.y}px)`;
      requestAnimationFrame(loop);
    };
    loop();
    return () => {};
  }, [spotRef, reduceMotion]);

  return (
    <motion.div
      ref={elRef}
      className="pointer-events-none fixed z-[999] h-32 w-32 rounded-full opacity-30"
      style={{
        background: "radial-gradient(circle, rgba(52,211,153,0.6) 0%, rgba(16,185,129,0.2) 40%, transparent 70%)",
        filter: "blur(10px)",
        transform: "translate(-9999px, -9999px)",
        willChange: "transform",
      }}
      aria-hidden="true"
    />
  );
}
