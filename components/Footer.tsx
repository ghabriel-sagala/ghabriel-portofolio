"use client";

import { ArrowUpRight, ExternalLink, Mail } from "lucide-react";
import { FaLinkedin as Linkedin, FaGithub as Github } from "react-icons/fa";

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/ghabriel-sagala",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/ghabriel-sagala-93bba027b",
    label: "LinkedIn",
  },
  {
    icon: Mail,
    href: "mailto:ghabrielsagala@gmail.com",
    label: "Email",
  },
];

const footerLinks = [
  {
    title: "Navigation",
    links: [
      { name: "Home", href: "#hero", external: false },
      { name: "About", href: "#about", external: false },
      { name: "Projects", href: "#projects", external: false },
      { name: "Certificates", href: "#sertifikat", external: false },
      { name: "Contact", href: "#contact", external: false },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Resume/CV", href: "/CV.pdf", external: true },
      {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/ghabriel-sagala-93bba027b",
        external: true,
      },
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050807] text-zinc-300">
      <div className="relative shell pb-8 pt-16 sm:pt-20">
        <div className="absolute top-0 right-0 left-0 h-0.5 w-full bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 right-0 h-16 rounded-b-lg bg-emerald-950/30" aria-hidden="true" />
        <div className="relative grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)_minmax(0,0.6fr)] md:gap-12">

          <div>
            <a
              href="#hero"
              className="group inline-flex min-h-11 items-center gap-2"
            >
              <span className="display text-[1.5rem] leading-none tracking-[-0.03em] text-emerald-400">
                GB
              </span>
              <span className="font-mono text-[13px] text-zinc-500 transition-colors group-hover:text-emerald-400">
                / Ghabriel
              </span>
            </a>
            <p className="mt-3 max-w-[24rem] text-[0.9375rem] leading-[1.7] text-zinc-400">
              Software engineer dan IT enthusiast berpengalaman dalam membangun
              solusi digital modern dengan standar kualitas tinggi.
            </p>
            <div className="mt-6 flex gap-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="inline-flex size-11 items-center justify-center rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-zinc-200 hover:border-emerald-400 hover:bg-emerald-500/15 hover:text-emerald-300 transition-all"
                >
                  <Icon size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-mono text-[13px] text-zinc-500">
                {section.title}
              </h3>
              <ul className="mt-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="group flex min-h-9 items-center gap-2 text-[0.9375rem] text-zinc-400 transition-colors hover:text-emerald-400"
                    >
                      <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-emerald-500">
                        {link.name}
                      </span>
                      <ExternalLink
                        size={11}
                        aria-hidden="true"
                        className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-emerald-500/20 pt-8">
          <p className="display text-[clamp(2.25rem,6.6vw,5.25rem)] leading-[0.95] tracking-[-0.04em] text-zinc-100 bg-gradient-to-r from-zinc-100 via-emerald-200 to-emerald-500 bg-clip-text text-transparent">
            Ghabriel Theo Petra Sagala
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="text-[13px] leading-relaxed text-zinc-500">
            <p>
              &copy; {currentYear} Ghabriel Theo Petra Sagala. All rights
              reserved.
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-x-1">
              Dibangun dengan{" "}
              <span aria-hidden="true">&hearts;</span> menggunakan{" "}
              <a
                href="https://nextjs.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 underline decoration-zinc-600 underline-offset-4 hover:text-emerald-400 hover:decoration-emerald"
              >
                Next.js
              </a>
              ,{" "}
              <a
                href="https://react.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 underline decoration-zinc-600 underline-offset-4 hover:text-emerald-400 hover:decoration-emerald"
              >
                React
              </a>
              , &amp;{" "}
              <a
                href="https://tailwindcss.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 underline decoration-zinc-600 underline-offset-4 hover:text-emerald-400 hover:decoration-emerald"
              >
                Tailwind CSS
              </a>
            </p>
          </div>

          <a
            href="#hero"
            className="group inline-flex min-h-11 items-center gap-2 self-start rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 font-mono text-[13px] text-emerald-300 transition-colors hover:bg-emerald-500 hover:text-zinc-950 md:self-end"
          >
            Kembali ke Atas
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}