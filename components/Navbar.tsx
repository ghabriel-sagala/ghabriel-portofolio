"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Certificates", href: "#sertifikat" },
];

export default function Navbar() {
  const reduceMotion = useReducedMotionPreference();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observedSections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);
    if (observedSections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          );
        const currentSection = visibleSections[0]?.target.id;
        if (currentSection) setActiveSection(currentSection);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 },
    );

    observedSections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const springTransition = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 380, damping: 30 };

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.06,
        delayChildren: reduceMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 12 },
    show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.3, ease: "easeOut" as const } },
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-4 inset-x-0 z-50 mx-auto max-w-5xl px-4"
    >
      <motion.nav
        aria-label="Primary navigation"
        initial={false}
        animate={{
          paddingTop: scrolled ? 8 : 10,
          paddingBottom: scrolled ? 8 : 10,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={`flex items-center justify-between gap-3 rounded-full border bg-[#070D0B]/75 px-4 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.6)] sm:px-5 ${
          scrolled
            ? "border-emerald-400/35 bg-[#070D0B]/85"
            : "border-emerald-500/20"
        }`}
      >
        {/* Bespoke typographic wordmark */}
        <a
          href="#hero"
          className="group flex min-w-0 items-center gap-1.5"
          aria-label="Ghabriel Theo P. S. home"
        >
          <span className="font-display text-[1.0625rem] font-semibold leading-none tracking-[-0.03em] text-zinc-100 transition-colors group-hover:text-white sm:text-[1.125rem]">
            Ghabriel Theo
          </span>
          <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-emerald-400/80 transition-colors group-hover:text-emerald-300">
            /
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 md:inline">
            Malang, ID
          </span>
        </a>

        {/* Desktop nav with sliding active pill */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <li key={link.href} className="relative">
                <a
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setIsOpen(false)}
                  className="relative inline-flex min-h-9 items-center rounded-full px-4 py-1.5 text-sm font-medium transition-colors"
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full bg-emerald-500/15 border border-emerald-400/30"
                      transition={springTransition}
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      isActive
                        ? "text-emerald-300"
                        : "text-ink/60 hover:text-ink"
                    }`}
                  >
                    {link.name}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* CTA + mobile toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <motion.a
            href="mailto:ghabrielsagala@gmail.com"
            whileHover={reduceMotion ? undefined : { scale: 1.05 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            className="group relative hidden overflow-hidden rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-[0_0_0_0_rgba(16,185,129,0)] transition-shadow hover:shadow-[0_0_20px_rgba(16,185,129,0.5)] sm:inline-flex"
          >
            <span className="relative z-10">Hire Me</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
          </motion.a>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls={isOpen ? "mobile-navigation" : undefined}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-500/20 bg-[#070D0B]/60 text-ink transition-colors hover:border-emerald-400/40 md:hidden"
          >
            <span className="relative block h-4 w-5" aria-hidden="true">
              <motion.span
                className="absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current"
                animate={
                  isOpen
                    ? { top: 7, rotate: 45 }
                    : { top: 0, rotate: 0 }
                }
                transition={{ duration: 0.25, ease: "easeOut" }}
              />
              <motion.span
                className="absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current"
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="absolute left-0 top-[14px] h-0.5 w-5 rounded-full bg-current"
                animate={
                  isOpen
                    ? { top: 7, rotate: -45 }
                    : { top: 14, rotate: 0 }
                }
                transition={{ duration: 0.25, ease: "easeOut" }}
              />
            </span>
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
            className="absolute inset-x-4 top-full mt-3 overflow-hidden rounded-2xl border border-emerald-500/20 bg-[#070D0B]/90 p-4 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.6)] md:hidden"
          >
            <motion.ul
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="flex flex-col gap-1"
            >
              {navLinks.map((link, index) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <motion.li key={link.href} variants={itemVariants}>
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex items-center gap-3 rounded-xl px-3 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-emerald-500/10 text-emerald-300"
                          : "text-ink/70 hover:bg-white/5 hover:text-ink"
                      }`}
                    >
                      <span className="font-mono text-xs text-muted">
                        0{index + 1}
                      </span>
                      {link.name}
                    </a>
                  </motion.li>
                );
              })}
            </motion.ul>

            <div className="mt-3 border-t border-emerald-500/15 pt-3">
              <a
                href="mailto:ghabrielsagala@gmail.com"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 px-4 py-2.5 text-sm font-semibold text-zinc-950"
              >
                Hire Me
              </a>
              <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-wider text-muted">
                Malang, Indonesia
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
