"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

// Color tokens from globals.css
const OBSIDIAN = "#050807";
const EMERALD = "#059669";
const EMERALD_SOFT = "#10B981";
const EMERALD_BRIGHT = "#34D399";
const DEEP_SLATE = "#0F172A";
const JADE = "#065F46";
const SURFACE = "#18181B";

interface BackgroundEffectsProps {
  reducedMotion?: boolean;
}

export function BackgroundEffects({ reducedMotion }: BackgroundEffectsProps = {}) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    setPhase(Date.now() / 1000);
  }, []);

  // Animate orbs floating gently
  useEffect(() => {
    const ticks = setInterval(() => {
      setPhase((prev) => prev + 0.016);
    }, 16);
    return () => clearInterval(ticks);
  }, []);

  // Generate orb data
  const generateOrbs = () => {
    const orbs = [];
    for (let i = 0; i < 6; i++) {
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const size = Math.random() * 2 + 0.5;
      const opacity = Math.random() * 0.3 + 0.1;
      const duration = reducedMotion ? 0 : 15 + Math.random() * 10;
      orbs.push({ x, y, size, opacity, duration, index: i });
    }
    return orbs;
  };

  const orbs = generateOrbs();

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Layer 1: Top radial gradient aurora */}
      <motion.div
        className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <div className="relative block w-[600px] h-[600px] rounded-full filter blur-80 opacity-70" />
      </motion.div>

      {/* Layer 2: Middle radial gradient aurora */}
      <motion.div
        className="absolute bottom-1/3 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="relative block w-[500px] h-[500px] rounded-full filter blur-80 opacity-60" />
      </motion.div>

      {/* Layer 3: Bottom radial gradient aurora */}
      <motion.div
        className="absolute bottom-1/4 right-1/4 -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="relative block w-[400px] h-[400px] rounded-full filter blur-80 opacity-50" />
      </motion.div>

      {/* Architectural coordinate grid */}
      <div className="absolute inset-0 grid grid-cols-2 gap-0 rounded-[8px] overflow-hidden" style={{
        backgroundImage: `
          linear-gradient(to right, ${EMERALD}12 1px, transparent 1px),
          linear-gradient(to bottom, ${EMERALD}12 1px, transparent 1px)
        `,
        backgroundSize: "48px 48px",
        maskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, #000 30%, transparent 70%)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, #000 30%, transparent 70%)",
        maskComposite: "exclude",
        WebkitMaskComposite: "xor",
      }} />

      {/* Faint film-grain noise texture */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E)`,
      }} />

      {/* Slow-drifting ambient light orbs */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${EMERALD}20 0%, transparent 50%)`,
          willChange: "transform",
        }}
      >
        {orbs.map((orb) => (
          <motion.div
            key={orb.index}
            className="absolute rounded-full bg-emerald/20"
            style={{
              left: `${orb.x}%`,
              top: `${orb.y}%`,
              width: `${orb.size * 10}px`,
              height: `${orb.size * 10}px`,
              transform: `translate(-50%, -50%)`,
              opacity: orb.opacity,
            }}
            animate={reducedMotion ? {} : {
              x: [0, Math.random() * 30 - 15],
              y: [0, Math.random() * 30 - 15],
            }}
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      {/* Subtle vertical scanline accent for depth */}
      <motion.div
        className="absolute right-0 top-0 bottom-0 w-[1px] bg-emerald/5"
        animate={{ x: reducedMotion ? 0 : [0, 4] }}
        transition={{ duration: reducedMotion ? 0 : 20, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}