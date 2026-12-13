"use client";

import { useRef, useState, useCallback, type MouseEvent } from "react";
import { ArrowDown, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

export default function Hero() {
  const reduceMotion = useReducedMotionPreference();
  const panelRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const onMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      setMouse({
        x: (e.clientX - rect.left) / rect.width - 0.5,
        y: (e.clientY - rect.top) / rect.height - 0.5,
      });
    },
    [],
  );

  return (
          <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen flex-col pt-24 pb-10"
    >
      {/* Ambient obsidian / emerald mesh */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(ellipse 55% 45% at 18% 30%, rgba(16,185,129,0.12) 0%, transparent 70%),
            radial-gradient(ellipse 45% 40% at 82% 62%, rgba(5,150,105,0.1) 0%, transparent 70%),
            radial-gradient(ellipse 40% 35% at 75% 18%, rgba(52,211,153,0.06) 0%, transparent 70%),
            var(--color-obsidian)
          `,
        }}
        aria-hidden="true"
      />

              <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Staggered hero entrance */}
        <motion.div
          className="flex flex-col items-center text-center"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: reduceMotion ? 0 : 0.08,
                delayChildren: reduceMotion ? 0 : 0.1,
              },
            },
          }}
        >
          {/* Monospace eyebrow */}
          <motion.p
            className="font-mono text-xs leading-relaxed tracking-[0.2em] uppercase text-emerald-300/90 mb-3"
            variants={{
              hidden: { opacity: 0, y: 8 },
              show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.45, ease: "easeOut" } },
            }}
          >
            GHABRIEL THEO — FULL-STACK & BACKEND ENGINEER
          </motion.p>

          {/* Compact display headline — 2 balanced lines */}
          <motion.h1
            id="hero-heading"
            className="mt-2 max-w-2xl text-center font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.15] text-ink"
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: reduceMotion ? 0 : 0.5, ease: "easeOut", delay: reduceMotion ? 0 : 0.05 },
              },
            }}
          >
            <span className="text-white">Building the</span> <span className="text-[#10B981]">invisible systems</span><br /><span className="text-white">that power</span> <span className="text-[#10B981]">visible experiences.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="mt-3 max-w-xl text-sm sm:text-base text-gray-400"
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.45, ease: "easeOut", delay: reduceMotion ? 0 : 0.12 } },
            }}
          >
            Full-stack engineer specializing in scalable backend architectures, responsive web platforms, and connected hardware-software systems built for real-world utility.
          </motion.p>

                    {/* Horizontal action buttons */}
          <motion.div
            className="mt-6 flex flex-row items-center justify-center gap-3"
            variants={{
              hidden: { opacity: 0, y: 8 },
              show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.4, ease: "easeOut", delay: reduceMotion ? 0 : 0.18 } },
            }}
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#10B981] hover:bg-[#34D399] text-[#04110B] font-semibold px-6 py-2.5 text-sm shadow-[0_0_25px_rgba(16,185,129,0.35)] transition-all"
            >
              Explore Selected Projects
              <ArrowDown
                size={14}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </a>
            <a
              href="/CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-[#0B120F]/90 px-6 py-2.5 text-sm font-medium text-gray-200 transition-colors hover:bg-[#111C17] hover:border-emerald-500/40"
            >
              View CV & Resume
              <ExternalLink
                size={13}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
                    </motion.div>
        </motion.div>
      </div>

      {/* Panoramic system-topology banner */}
      <motion.div
        ref={panelRef}
        onMouseMove={onMouseMove}
        onMouseLeave={() => setMouse({ x: 0, y: 0 })}
        className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mt-16"
        aria-hidden="true"
        variants={{
          hidden: { opacity: 0, y: 16 },
          show: {
            opacity: 1,
            y: 0,
            transition: { duration: reduceMotion ? 0 : 0.5, ease: "easeOut", delay: reduceMotion ? 0 : 0.25 },
          },
        }}
        initial="hidden"
        animate="show"
      >
                <div
          className="relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-[#060D0A] via-[#091812] to-[#0C241B]"
          style={{
            height: "260px",
            maxWidth: "60rem",
            marginInline: "auto",
          }}
        >
          {/* Subtle deep-emerald vignette */}
          <div
            className="pointer-events-none absolute inset-0 mix-blend-overlay"
            style={{
              background: "radial-gradient(ellipse at 78% 22%, rgba(16,185,129,0.28) 0%, transparent 55%)",
            }}
          />

          {/* Isometric system topology — general engineering only */}
          <svg
            viewBox="0 0 560 320"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* faint coordinate grid */}
            <defs>
              <pattern
                id="topo-grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="#34D399"
                  strokeOpacity="0.12"
                  strokeWidth="1"
                />
              </pattern>
              <pattern
                id="topo-grid-fine"
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 8 0 L 0 0 0 8"
                  fill="none"
                  stroke="#34D399"
                  strokeOpacity="0.05"
                  strokeWidth="1"
                />
              </pattern>
              <radialGradient id="node-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#34D399" stopOpacity="0.9" />
                <stop offset="60%" stopColor="#10B981" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="routing-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#34D399" stopOpacity="0.9" />
              </linearGradient>
              {/* Data packet gradient */}
              <linearGradient id="packet-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#34D399" stopOpacity="1" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0.6" />
              </linearGradient>
            </defs>

            <g className="pointer-events-none">
              {/* base grid layers */}
              <rect x="0" y="0" width="560" height="320" fill="url(#topo-grid-fine)" />
              <rect x="0" y="0" width="560" height="320" fill="url(#topo-grid)" opacity="0.8" />

              {/* architecture blocks */}
              <g fill="none" stroke="#10B981" strokeOpacity="0.45" strokeWidth="1">
                <rect x="28" y="44" width="120" height="84" rx="8" />
                <rect x="28" y="158" width="120" height="98" rx="8" />
                <rect x="236" y="44" width="160" height="84" rx="8" />
                <rect x="236" y="164" width="160" height="98" rx="8" />
                <rect x="430" y="70" width="92" height="110" rx="10" />
              </g>

              {/* block labels as faint mono strokes */}
              <g fill="#34D399" fillOpacity="0.65" fontFamily="monospace" fontSize="9" letterSpacing="1">
                <text x="46" y="70">CLIENT UI</text>
                <text x="46" y="182">RELATIONAL DB</text>
                <text x="254" y="68">API GATEWAY</text>
                <text x="254" y="186">IOT / HARDWARE</text>
                <text x="436" y="86">CLOUD DEPLOY</text>
              </g>

              {/* routing lines (polyline paths) */}
              <g fill="none" stroke="url(#routing-grad)" strokeOpacity="0.85" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
                <path id="route-top" d="M 148 112 L 236 100 L 300 100 L 370 100 L 420 112" />
                <path id="route-left" d="M 30 270 L 80 200 L 140 130" />
                <path d="M 140 158 L 140 204 L 140 232" />
                <path d="M 396 126 L 430 126 L 430 134" />
                <path d="M 140 240 L 236 170 L 300 170 L 370 170 L 396 164" />
              </g>

              {/* glowing nodes along paths — with pulse animation */}
              <g>
                {/* Node: Backend (80,200) */}
                <motion.circle cx="80" cy="200" r="6" fill="url(#node-glow)" 
                  animate={reduceMotion ? {} : { r: [6, 9, 6] }} 
                  transition={{ duration: reduceMotion ? 0 : 2.4, repeat: Infinity, ease: "easeInOut" }}
                  initial={false}
                />
                <circle cx="80" cy="200" r="2" fill="#34D399" />
                {/* Node: API Routes (140,130) */}
                <motion.circle cx="140" cy="130" r="6" fill="url(#node-glow)" 
                  animate={reduceMotion ? {} : { r: [6, 10, 6] }} 
                  transition={{ duration: reduceMotion ? 0 : 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                  initial={false}
                />
                <circle cx="140" cy="130" r="2" fill="#34D399" />
                {/* Node: Database (140,232) */}
                <motion.circle cx="140" cy="232" r="6" fill="url(#node-glow)" 
                  animate={reduceMotion ? {} : { r: [6, 8, 6] }} 
                  transition={{ duration: reduceMotion ? 0 : 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                  initial={false}
                />
                <circle cx="140" cy="232" r="2" fill="#34D399" />
                {/* Node: API midpoint (300,100) */}
                <motion.circle cx="300" cy="100" r="6" fill="url(#node-glow)" 
                  animate={reduceMotion ? {} : { r: [6, 9, 6] }} 
                  transition={{ duration: reduceMotion ? 0 : 2.6, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
                  initial={false}
                />
                <circle cx="300" cy="100" r="2" fill="#34D399" />
                {/* Node: IoT Edge (370,170) */}
                <motion.circle cx="370" cy="170" r="6" fill="url(#node-glow)" 
                  animate={reduceMotion ? {} : { r: [6, 8, 6] }} 
                  transition={{ duration: reduceMotion ? 0 : 3.0, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                  initial={false}
                />
                <circle cx="370" cy="170" r="2" fill="#34D399" />
                {/* Node: View (420,112) */}
                <motion.circle cx="420" cy="112" r="6" fill="url(#node-glow)" 
                  animate={reduceMotion ? {} : { r: [6, 10, 6] }} 
                  transition={{ duration: reduceMotion ? 0 : 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                  initial={false}
                />
                <circle cx="420" cy="112" r="2" fill="#34D399" />
              </g>

              {/* direction arrows on key routes */}
              <g fill="#34D399" fillOpacity="0.9">
                <path d="M 70 190 L 80 200 L 74 202 Z" />
                <path d="M 132 132 L 140 130 L 138 136 Z" />
                <path d="M 290 100 L 300 100 L 298 104 Z" />
                <path d="M 360 170 L 370 170 L 368 166 Z" />
              </g>

              {/* highlight corner accent sweep */}
              <path
                d="M 560 0 L 560 60 L 500 0 Z"
                fill="#34D399"
                fillOpacity="0.08"
              />
            </g>
          </svg>

          {/* Animated data packets traveling along paths */}
          <g className="pointer-events-none">
            {/* Packet on route-top: travels from left to right */}
            <motion.circle r="3" fill="url(#packet-grad)" 
              initial={false}
              animate={reduceMotion ? {} : {
                offsetDistance: [0, 560],
              }}
              transition={{
                duration: reduceMotion ? 0 : 3.5,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <animateMotion dur="3.5s" repeatCount="indefinite" rotate="auto" 
                path="M 148 112 L 236 100 L 300 100 L 370 100 L 420 112" 
                begin="0s"
              />
            </motion.circle>
            {/* Second packet on route-top with delay */}
            <motion.circle r="2.5" fill="#34D399" opacity="0.8" 
              initial={false}
            >
              <animateMotion dur="3.5s" repeatCount="indefinite" 
                path="M 148 112 L 236 100 L 300 100 L 370 100 L 420 112" 
                begin="1.75s"
              />
            </motion.circle>

            {/* Packet on route-left: travels from bottom-left to top */}
            <motion.circle r="3" fill="url(#packet-grad)" 
              initial={false}
            >
              <animateMotion dur="3.2s" repeatCount="indefinite" rotate="auto" 
                path="M 30 270 L 80 200 L 140 130" 
                begin="0.5s"
              />
            </motion.circle>
            {/* Second packet on route-left */}
            <motion.circle r="2.5" fill="#10B981" opacity="0.7" 
              initial={false}
            >
              <animateMotion dur="3.2s" repeatCount="indefinite" 
                path="M 30 270 L 80 200 L 140 130" 
                begin="2.1s"
              />
            </motion.circle>

            {/* Packet on bottom route */}
            <motion.circle r="2.5" fill="#34D399" opacity="0.6" 
              initial={false}
            >
              <animateMotion dur="4s" repeatCount="indefinite" 
                path="M 140 240 L 236 170 L 300 170 L 370 170 L 396 164" 
                begin="1s"
              />
            </motion.circle>
          </g>

          {/* Framer ambient pulse on key pathways */}
          <motion.g
            className="pointer-events-none absolute inset-0"
            animate={reduceMotion ? {} : { opacity: [0.18, 0.42, 0.18] }}
            transition={{
              duration: reduceMotion ? 0 : 4.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            initial={false}
          >
            <path
              d="M 148 112 L 236 100 L 300 100 L 370 100 L 420 112"
              fill="none"
              stroke="#34D399"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.5"
            />
            <path
              d="M 30 270 L 80 200 L 140 130"
              fill="none"
              stroke="#10B981"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.4"
              strokeDasharray="2 6"
            />
          </motion.g>

          {/* Mouse parallax (subtle, zero layout shift) */}
          <motion.div
            className="absolute inset-0"
            style={{ transform: `translate(${mouse.x * 10}px, ${mouse.y * 6}px)`, willChange: "transform" }}
            animate={reduceMotion ? undefined : { x: mouse.x * 10, y: mouse.y * 6 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
            aria-hidden="true"
          >
            <div
              className="h-full w-full"
              style={{
                background: "radial-gradient(circle at 78% 22%, rgba(52,211,153,0.18) 0%, transparent 45%)",
              }}
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Floating spotlight card (bottom-right on desktop; stacked on mobile) */}
      <div
        className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pb-4 sm:pb-8 lg:pb-10"
        aria-hidden="true"
      />
    </section>
  );
}
