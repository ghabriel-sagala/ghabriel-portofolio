"use client";

import { useRef, useCallback, useState } from "react";
import { motion } from "framer-motion";

interface LiquidRippleWrapperProps {
  children: React.ReactNode;
  active?: boolean;
  onTap?: () => void;
  onLeave?: () => void;
}

export default function LiquidRippleWrapper({
  children,
  active = false,
  onTap,
  onLeave,
}: LiquidRippleWrapperProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [ripple, setRipple] = useState(false);

  const move = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (!active) return;
      const rect = hostRef.current?.getBoundingClientRect();
      if (!rect) return;
      const point = "touches" in e ? e.touches[0] : e;
      setPos({
        x: ((point.clientX - rect.left) / rect.width) * 100,
        y: ((point.clientY - rect.top) / rect.height) * 100,
      });
    },
    [active],
  );

  const start = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (!active) {
      setRipple(false);
        onTap?.();
        return;
      }
      move(e);
      setRipple(true);
    },
    [active, move, onTap],
  );

  const end = useCallback(() => {
    setRipple(false);
    onLeave?.();
  }, [onLeave]);

  return (
    <div
      ref={hostRef}
      className="absolute inset-0 h-full w-full overflow-hidden"
      style={{ touchAction: "none" }}
      onMouseMove={move}
      onMouseEnter={() => {}}
      onMouseLeave={end}
      onPointerDown={start}
      onPointerUp={end}
      onPointerLeave={end}
      aria-hidden="true"
    >
      {/* Liquid distortion layer */}
      {active && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
          animate={ripple ? { scale: 1 } : { scale: 0.98 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <svg
            className="absolute inset-0 h-full w-full"
            style={{ filter: "url(#liquid-legacy)" }}
            aria-hidden="true"
          >
            <defs>
              <filter id="liquid-legacy">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.02"
                  numOctaves="2"
                  seed="3"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  scale={ripple ? 14 : 0}
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
              <radialGradient
                id="liquid-glow"
                cx="50%"
                cy="50%"
                r="50%"
              >
                <stop offset="0%" stopColor="#34D399" stopOpacity="0.35" />
                <stop offset="55%" stopColor="#10B981" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              fill="url(#liquid-glow)"
              style={{
                transform: `translate(${-pos.x}%, ${-pos.y}%) scale(2.4)`,
                transformOrigin: "50% 50%",
              }}
            />
          </svg>
        </motion.div>
      )}

      {children}
    </div>
  );
}
