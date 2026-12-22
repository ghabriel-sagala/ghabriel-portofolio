"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft, ExternalLink } from "lucide-react";
import Image from "next/image";

interface InfiniteZoomBridgeProps {
  project: {
    id: string | number;
    title: string;
    shortDesc?: string;
    image: string;
    tech?: string[];
    category?: string;
    role?: string;
  };
  onClose: () => void;
  reduceMotion?: boolean;
}

export default function InfiniteZoomBridge({
  project,
  onClose,
  reduceMotion = false,
}: InfiniteZoomBridgeProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  // Progression: 0 -> zoomed thumbnail -> detail strip -> open for full res
  useEffect(() => {
    if (!reduceMotion) {
      const t = setTimeout(() => setStep(1), 60);
      return () => clearTimeout(t);
    }
  }, [reduceMotion]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`zoom-${project.id}-${step}`}
        ref={stageRef}
        initial={false}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/60"
        style={{
          transition: "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        animate={reduceMotion ? {} : { scale: 1 + step * 0.04 }}
        transition={{
          duration: reduceMotion ? 0 : 0.6,
          ease: "easeOut",
        }}
      >
        {/* Step 0: thumbnail with gentle zoom pulse */}
        <motion.div
          key={`frame-${step}`}
          initial={false}
          className="relative"
          style={{
            aspectRatio: "16 / 10",
            maxHeight: "220px",
            background: "radial-gradient(circle at 50% 50%, rgba(16,185,129,0.14), rgba(5,8,7,0.9))",
          }}
          animate={reduceMotion ? {} : { opacity: 1 - step * 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
        >
          <a
            href={project.image}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} full-size image in a new tab`}
            className="group relative block h-full w-full"
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="90vw"
              className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
              style={{
                transform: `scale(${1 + step * 0.06})`,
                transition: reduceMotion ? "none" : "transform 0.6s cubic-bezier(0.22,1,0.36,1)",
              }}
            />
            <span className="absolute bottom-3 right-3 z-10 inline-flex min-h-11 items-center gap-1.5 rounded-md border border-white/40 bg-neutral/90 px-3 text-[11px] font-medium text-white">
              <ExternalLink size={12} />
              {step === 1 ? "Open full size" : "Open full size"}
            </span>
          </a>
        </motion.div>

        {/* Detail strip that fades in at step 1 */}
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 8 }}
              className="absolute bottom-0 left-0 right-0 p-3 text-[11px] font-mono text-emerald-300/80 bg-black/40 backdrop-blur-sm"
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
            >
              {project.category && (
                <span className="mr-2 opacity-70">{project.category}</span>
              )}
              {project.role && (
                <span className="ml-2 opacity-70">· {project.role}</span>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clear back / close affordance */}
        <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/45 bg-neutral/90 text-white transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-label="Close zoom preview"
          >
            <X size={16} />
          </button>
        </div>

        {/* Subtle return hint when zoomed */}
        {step === 1 && (
          <motion.button
            key="back-hint"
            type="button"
            onClick={() => setStep(0)}
            className="absolute left-3 bottom-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-neutral/80 px-3 text-[11px] font-mono text-white/80 transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-label="Return to thumbnail"
          >
            <ArrowLeft size={12} />
            Back to thumbnail
          </motion.button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
