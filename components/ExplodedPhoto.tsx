"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Cpu, Zap } from "lucide-react";

interface ExplodedPhotoProps {
  className?: string;
  source: string;
  alt: string;
  reduceMotion?: boolean;
  effectsOn?: boolean;
  onMouseMove?: (e: React.MouseEvent<HTMLDivElement>) => void;
  onMouseLeave?: () => void;
}

export default function ExplodedPhoto({
  className,
  source,
  alt,
  reduceMotion = false,
  effectsOn = false,
  onMouseMove,
  onMouseLeave,
}: ExplodedPhotoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, z: 0 });

  const applyTilt = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!effectsOn) return;
      const rect = e.currentTarget.getBoundingClientRect();
      setTilt({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 14,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 10,
        z: 4,
      });
      onMouseMove?.(e);
    },
    [effectsOn, onMouseMove],
  );

  return (
    <div
      ref={containerRef}
      className={`group relative overflow-hidden ${className ?? ""}`}
      onMouseMove={applyTilt}
      onMouseLeave={() => {
        setTilt({ x: 0, y: 0, z: 0 });
        onMouseLeave?.();
      }}
      style={{
        perspective: "800px",
        overflow: "visible",
      }}
    >
      {/* Far layer: grid/surface */}
      <div
        className="absolute inset-0 rounded-xl"
        style={{
          background: "linear-gradient(to bottom, rgba(255,255,255,0.04), transparent)",
          transform: "translateZ(-60px)",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      {/* Mid layer: main image card */}
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-xl border border-white/10 bg-black/40"
        style={{
          transform: `translate3d(${tilt.x}px, ${tilt.y}px, ${tilt.z}px)`,
          willChange: "transform",
          transition: reduceMotion ? "none" : "transform 0.22s ease-out",
        }}
      >
        <Image
          src={source}
          alt={alt}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 420px, 480px"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Front layer: badge / tech stack strip */}
      <motion.div
        className="absolute left-2.5 right-2.5 bottom-2.5 rounded-lg px-3 py-2 text-[11px] font-mono text-emerald-300/90 bg-[#0B1310]/80 backdrop-blur-sm border border-emerald-500/20"
        style={{
          transform: `translate3d(${tilt.x * 0.6}px, ${tilt.y * 0.6}px, 20px)`,
          willChange: "transform",
          transition: reduceMotion ? "none" : "transform 0.22s ease-out",
        }}
      >
        <div className="flex items-center gap-2">
          <span className="shrink-0" aria-hidden="true">
            <Cpu size={13} />
          </span>
          <span className="truncate">Fullstack · IoT</span>
          <span className="opacity-40">·</span>
          <span className="shrink-0" aria-hidden="true">
            <Zap size={12} />
          </span>
        </div>
      </motion.div>
    </div>
  );
}
