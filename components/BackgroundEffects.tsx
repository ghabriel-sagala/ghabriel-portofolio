"use client";

import { motion } from "framer-motion";

const EMERALD = "#059669";
const orbs = [
  { x: 14, y: 24, size: 1.2, opacity: 0.15, duration: 18, driftX: 14, driftY: -9 },
  { x: 32, y: 76, size: 1.5, opacity: 0.19, duration: 20, driftX: -11, driftY: 12 },
  { x: 53, y: 38, size: 0.9, opacity: 0.13, duration: 22, driftX: 9, driftY: 14 },
  { x: 71, y: 69, size: 1.7, opacity: 0.17, duration: 24, driftX: -14, driftY: -8 },
  { x: 86, y: 31, size: 1.1, opacity: 0.14, duration: 19, driftX: 12, driftY: 10 },
  { x: 43, y: 88, size: 1.3, opacity: 0.16, duration: 21, driftX: -8, driftY: -13 },
];

interface BackgroundEffectsProps {
  reducedMotion?: boolean;
}

export function BackgroundEffects({ reducedMotion }: BackgroundEffectsProps = {}) {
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
            key={`${orb.x}-${orb.y}`}
            className="absolute rounded-full bg-emerald/20"
            style={{
              left: `${orb.x}%`,
              top: `${orb.y}%`,
              width: `${orb.size * 10}px`,
              height: `${orb.size * 10}px`,
              transform: `translate(-50%, -50%)`,
              opacity: orb.opacity,
            }}
            animate={reducedMotion ? {} : { x: [0, orb.driftX], y: [0, orb.driftY] }}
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