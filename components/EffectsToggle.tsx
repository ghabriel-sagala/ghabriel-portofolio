"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { useEffectsPref } from "@/lib/effects-control";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export default function EffectsToggle() {
  const { kind, setKind } = useEffectsPref();
  // On mount and on change of system preference, align default.
  useEffect(() => {
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    if (reduced) {
      setKind("off");
    }
  }, []);

  const on = kind === "on";
  const note = on
    ? "Effects on · subtle motion is active"
    : "Effects off · static, fastest read";

  return (
    <motion.button
      type="button"
      aria-pressed={on}
      aria-label={note}
      onClick={() => setKind(on ? "off" : "on")}
      className="group relative inline-flex min-w-[160px] items-center justify-between rounded-lg border border-emerald-500/20 bg-[#0B1310]/80 px-3 py-1.5 text-xs font-mono text-emerald-300 transition-colors hover:border-emerald-500/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
      whileTap={{ scale: 0.98 }}
    >
      <span className="pr-2">
        <Zap
          size={13}
          aria-hidden="true"
          className={`inline-block transition-colors ${
            on ? "text-emerald-300" : "text-ink/30"
          }`}
        />
      </span>
      <span className="truncate">{note}</span>
      <span
        className={`absolute -right-1.5 top-1/2 -translate-y-1/2 inline-flex h-2.5 w-2.5 items-center justify-center rounded-full ${
          on ? "bg-emerald-400 shadow-sm" : "bg-ink/20"
        }`}
        aria-hidden="true"
      >
        <span
          className={`h-1 w-1 rounded-full transition-colors ${
            on ? "bg-[#050807]" : "bg-ink/40"
          }`}
        />
      </span>
    </motion.button>
  );
}
