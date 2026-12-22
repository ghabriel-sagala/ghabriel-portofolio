"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import { useEffectsPref } from "@/lib/effects-control";
import BeforeAfterSplit from "./BeforeAfterSplit";
import SpotlightCursor from "./SpotlightCursor";
import { useRef } from "react";

/* Dedicated full-width Featured Project Showcase (Malang Mbois). */
export default function FeaturedProject() {
  const reduceMotion = useReducedMotionPreference();
  const { kind: effectsOn } = useEffectsPref();
  const spotRef = useRef<{ x: number; y: number }>({ x: -9999, y: -9999 });

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="relative py-24 sm:py-32 lg:py-40"
    >
      {/* Ambient emerald radial glow */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(ellipse 50% 40% at 75% 30%, rgba(16, 185, 129, 0.08) 0%, transparent 70%),
            var(--color-obsidian)
          `,
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="shell">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.6, ease: "easeOut" }}
            >
              <p className="label enter-up stagger-1">01 / Featured Project</p>
              <h2
                id="featured-heading"
                className="display mt-3 text-h2 text-ink"
              >
                Malang Mbois
              </h2>
            </motion.div>
            <motion.p
              className="enter-up max-w-[34rem] text-jakarta text-lead leading-relaxed text-ink/60 lg:justify-self-end"
              style={{ animationDelay: "0.15s" }}
            >
              Malang Mbois — a real-time city monitoring portal built during my
              internship at Diskominfo Kota Malang.
            </motion.p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-center">
            <motion.div
              className="relative overflow-hidden rounded-2xl"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.1, ease: "easeOut" }}
            >
              {effectsOn ? (
                <BeforeAfterSplit
                  afterSrc="/Malang-Mbois.png"
                  afterAlt="Malang Mbois - integrated web portal for real-time CCTV monitoring across Malang city"
                  beforeLabel="Wireframe"
                  afterLabel="UI"
                  className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-emerald-500/20 bg-black/40"
                  caption=
                    <span className="font-mono text-[11px] text-ink/60">
                      Scaffold-first layout → responsive web portal with CCTV mapping
                    </span>
                  title=
                    <motion.h3
                      className="display text-2xl text-ink"
                      initial={false}
                      animate={reduceMotion ? undefined : { y: 0 }}
                      transition={{ duration: 0.45, delay: 0.1 }}
                    >
                      Malang Mbois
                    </motion.h3>
                  tags=
                    <span className="font-mono text-[11px] text-ink/70">
                      Web Development · Live portal
                    </span>
                />
              ) : (
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <Image
                    src="/Malang-Mbois.png"
                    alt="Malang Mbois - integrated web portal for real-time CCTV monitoring across Malang city"
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(5, 8, 7, 0.55) 0%, transparent 45%)",
                    }}
                    aria-hidden="true"
                  />
                </div>
              )}
              <div className="flex items-center gap-3 border-t border-line px-5 py-4">
                <span className="font-mono text-[11px] text-ink/50">Web Development</span>
                <span className="h-px flex-1 bg-line" />
                <span className="font-mono text-[11px] text-ink/70">Live portal</span>
              </div>
            </motion.div>

            <motion.div
              className="flex flex-col justify-center"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.2, ease: "easeOut" }}
            >
              <h3 className="display text-2xl text-ink">Web platforms, internal tools, and connected-device projects.</h3>
              <p className="mt-4 max-w-[34rem] text-jakarta text-lead leading-relaxed text-ink/60">
                The featured project sits at the center of the portfolio — a
                real-time city monitoring portal that aggregates public CCTV
                feeds into one responsive web experience.
              </p>
              <a
                href="#projects"
                className="btn btn--primary group mt-8 w-fit"
              >
                View selected work
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
