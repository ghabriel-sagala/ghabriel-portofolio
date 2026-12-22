"use client";
import AnimatedCounter from "./AnimatedCounter";
import { motion } from "framer-motion";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import { Cloud, PenTool, Search } from "lucide-react";
import { useEffectsPref } from "@/lib/effects-control";
import { useRef } from "react";
import ExplodedPhoto from "./ExplodedPhoto";
import SpotlightCursor from "./SpotlightCursor";

const toolkit = [
  { name: "Figma", icon: "🎨" },
  { name: "VS Code" },
  { name: "C++" },
  { name: "JavaScript" },
  { name: "Python" },
  { name: "Java" },
  { name: "Excel" },
  { name: "Laravel" },
  { name: "Next.js" },
  { name: "MySQL" },
];

const stats = [
  { target: 6, suffix: "+", label: "Proyek Selesai" },
  { target: 7, suffix: "+", label: "Sertifikat" },
  { target: 10, suffix: "+", label: "Kegiatan Mahasiswa" },
];

const services = [
  { title: "Rapid Prototyping", desc: "Pengujian ide sebelum ke produksi", icon: Search },
  { title: "API & Hardware", desc: "Integrasi sistem web dan IoT", icon: Cloud },
  { title: "Cloud-Ready", desc: "Solusi siap deploy modern", icon: Cloud },
  { title: "System Arch", desc: "Perancangan arsitektur terstruktur", icon: Cloud },
  { title: "Design System", desc: "Komponen konsisten & polished", icon: PenTool }
];

export default function About() {
  const reduceMotion = useReducedMotionPreference();
  const { kind: effectsOn } = useEffectsPref();
  const spotRef = useRef<{ x: number; y: number }>({ x: -9999, y: -9999 });

  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-32">
      <div className="shell">
        <motion.p
          className="label"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          02 / About
        </motion.p>

        <motion.div
          className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20"
          initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5, delay: 0.1 }}
        >
          {/* Profile photo with editorial frame — particle portrait + exploded view. */}
          <div className="relative flex min-w-0 flex-col">
                          {/* Photo with gradient border & glass card */}
              <p className="portrait-tagline-wrap portrait-tagline mb-2 w-full">
                &#8962; / Fullstack · IoT / Web &amp; Backend
              </p>
            <div className="relative">
              <div className="relative">
                <ExplodedPhoto
                  reduceMotion={reduceMotion}
                  effectsOn={effectsOn === "on"}
                  source="/profile.jpg"
                  alt="Ghabriel Theo Petra Sagala"
                  className="portrait-frame"
                  onMouseMove={(e: React.MouseEvent<HTMLDivElement>) => {
                    spotRef.current = { x: e.clientX, y: e.clientY };
                  }}
                  onMouseLeave={() => {
                    spotRef.current = { x: -9999, y: -9999 };
                  }}
                />
                {effectsOn && (
                  <SpotlightCursor spotRef={spotRef} reduceMotion={reduceMotion} />
                )}
              </div>

              {/* Subtle glow behind photo */}
              <div
                className="absolute -bottom-4 -right-4 h-32 w-32 rounded-full bg-emerald/10 blur-3xl"
                aria-hidden="true"
              />
            </div>

            {/* Stats grid with enhanced styling */}
            <div className="mt-8 flex gap-5">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  className="flex-1 rounded-lg bg-surface/50 p-4 border border-line/50"
                  initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: reduceMotion ? 0 : 0.4, delay: 0.15 }}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                >
                  <p className="display text-stat leading-none text-ink">
                    <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 label">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* About content */}
          <div className="flex flex-col">
            <motion.p
              className="label"
              initial={reduceMotion ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: reduceMotion ? 0 : 0.3, delay: 0.2 }}
            >
              About Me
            </motion.p>

            <motion.h3
              className="display mt-3 text-[1.75rem] leading-[1.15] text-ink sm:text-[2rem]"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: reduceMotion ? 0 : 0.4, delay: 0.22 }}
            >
              Ghabriel Theo Petra Sagala
            </motion.h3>

            <motion.p
              className="mt-2 font-mono text-[12px] text-ink/40 tracking-wide"
              initial={reduceMotion ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: reduceMotion ? 0 : 0.3, delay: 0.25 }}
            >
              Software Engineer &amp; IT Enthusiast
            </motion.p>

            {/* Professional Summary */}
            <motion.p
              className="mt-5 text-sm sm:text-[15px] leading-relaxed text-gray-300 max-w-xl"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: reduceMotion ? 0 : 0.45, delay: 0.28 }}
            >
              Information Technology student (D3) at Universitas Brawijaya focusing on
              backend and full-stack web development with Laravel, React.js, Next.js,
              and MySQL. Currently working as a Software Engineer Intern (Backend
              Developer) at Dinas Komunikasi dan Informatika Kota Malang, re-engineering
              the Malang Mbois public service application into a responsive cross-device
              web platform with real-time CCTV mapping and public API integrations.
              Experienced in relational database design, MVC architecture, RESTful APIs,
              and hardware-software IoT prototypes, complemented by leadership experience
              coordinating large-scale campus programs and student quality standards.
            </motion.p>

            <motion.p
              className="mt-5 text-jakarta leading-[1.75] text-ink/50"
              style={{ maxWidth: "38rem" }}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: reduceMotion ? 0 : 0.4, delay: 0.32 }}
            >
              I build efficient, interactive software — from intuitive UIs to
              hardware automation and resilient system architectures.
            </motion.p>

            {/* Services list */}
            <motion.div
              className="mt-10"
              initial={reduceMotion ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: reduceMotion ? 0 : 0.3, delay: 0.32 }}
            >
              <p className="label">What I Do</p>
              <ul className="mt-4 flex flex-col gap-0">
                {services.map((service, index) => (
                  <motion.li
                    key={service.title}
                    className="group flex gap-4 border-t border-line py-4 last:border-b last:pb-0 sm:gap-6"
                    initial={reduceMotion ? false : { opacity: 0, y: 6, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: reduceMotion ? 0 : 0.35, delay: 0.35 + index * 0.05 }}
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                  >
                    <service.icon
                      size={18}
                      className="shrink-0 text-ink/20 group-hover:text-emerald/70 transition-colors duration-200"
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block text-[1.0625rem] font-medium leading-snug text-ink">
                        {service.title}
                      </span>
                      <span className="mt-1 text-jakarta text-[0.9375rem] leading-relaxed text-ink/40">
                        {service.desc}
                      </span>
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* Toolkit pills */}
        <motion.div
          className="mt-16"
          initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduceMotion ? 0 : 0.4, delay: 0.4 }}
        >
          <p className="label">Toolkit · Tools I Use</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {toolkit.map((tool, index) => (
              <motion.li
                key={tool.name}
                className="group relative rounded-sm border border-line/60 bg-surface/30 px-3 py-2 font-mono text-[12px] text-ink/50 transition-colors duration-200 hover:border-emerald/40 hover:bg-surface/50 hover:text-emerald"
                initial={reduceMotion ? false : { opacity: 0, y: 4, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: reduceMotion ? 0 : 0.3, delay: 0.42 + index * 0.02 }}
                whileHover={reduceMotion ? undefined : { y: -2, scale: 1.02 }}
              >
                {tool.icon ? (
                  <span aria-hidden="true" className="mr-2">{tool.icon}</span>
                ) : null}
                {tool.name}
                {/* Hover tooltip */}
                <span
                  className="absolute -top-8 left-1/2 -translate-x-1/2 rounded-sm bg-surface px-2 py-1 font-mono text-[10px] text-ink/70 opacity-0 transition-opacity duration-200 group-hover:opacity-100 whitespace-nowrap"
                >
                  {tool.name}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}