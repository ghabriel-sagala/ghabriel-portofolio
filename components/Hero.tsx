"use client";

import Image from "next/image";
import { ArrowUpRight, Search } from "lucide-react";
import { useRef, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

/* Mobile-first responsive split hero: content on the left, framed
   profile photo on the right. Landscape-proportioned, no squish. */
export default function Hero() {
  const reduceMotion = useReducedMotionPreference();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleTilt(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: px * 10, y: py * -10 });
  }

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[90vh] flex-col overflow-hidden pb-0 pt-[calc(var(--nav-h)+2rem)] sm:pt-[calc(var(--nav-h)+2.5rem)]"
    >
      {/* Ambient emerald radial mesh behind the hero */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(ellipse 55% 45% at 20% 35%, rgba(16, 185, 129, 0.12) 0%, transparent 70%),
            radial-gradient(ellipse 45% 40% at 85% 65%, rgba(5, 150, 105, 0.1) 0%, transparent 70%),
            radial-gradient(ellipse 40% 35% at 60% 15%, rgba(52, 211, 153, 0.06) 0%, transparent 70%),
            var(--color-obsidian)
          `,
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Mobile-first split: stacked on mobile, 12-col grid on lg */}
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[90vh]">
          {/* Left content (lg:col-span-7) */}
          <div className="lg:col-span-7">
            <motion.div
              className="flex flex-col text-left"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.6, ease: "easeOut" }}
            >
              <p className="label enter-up stagger-1">
                Ghabriel Theo P. S.
                <span aria-hidden="true" className="mx-1" />
                <span aria-hidden="true" className="mx-1" />
                Malang, Indonesia
              </p>

              <h1
                id="hero-heading"
                className="display mt-5 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.08] text-ink sm:mt-6"
              >
                <span className="block">Interfaces for</span>
                <span className="block bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
                  real systems.
                </span>
              </h1>

              <motion.p
                className="enter-up mt-5 max-w-[34rem] text-jakarta text-lead leading-relaxed text-ink/60"
                style={{ animationDelay: "0.35s" }}
              >
                I build web experiences for real-world work — connecting clear
                interfaces to the systems and devices that power them.
              </motion.p>

              <div
                className="enter-up mt-7 flex flex-wrap items-start gap-3"
                style={{ animationDelay: "0.45s" }}
              >
                <a href="#projects" className="btn btn--primary group whitespace-nowrap">
                  View selected work
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <a
                  href="/CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--tonal group whitespace-nowrap"
                >
                  View CV
                  <Search
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right visual (lg:col-span-5): framed profile photo */}
          <div className="lg:col-span-5 flex justify-center">
            <div
              onMouseMove={handleTilt}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              className="relative w-full max-w-[22rem] sm:max-w-[26rem] transition-transform duration-200 ease-out"
              style={{
                transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
              }}
            >
              {/* Ambient emerald backlight glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-8 rounded-full bg-emerald/10 blur-3xl"
              />

              {/* Emerald-to-obsidian gradient border frame */}
              <div className="rounded-2xl p-[1px] bg-gradient-to-b from-emerald via-emerald/60 to-obsidian">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src="/profile.jpg"
                    alt="Ghabriel Theo Petra Sagala"
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, 420px"
                    className="object-cover object-top"
                  />
                  {/* Gradient overlay for depth */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(5, 8, 7, 0.55) 0%, transparent 45%)",
                    }}
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Floating status pill badge anchored to corner */}
              <div className="absolute -top-3 -right-3 rounded-full border border-line-strong bg-surface px-4 py-2 shadow-lg">
                <p className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                  Open to work
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
