import { ArrowRight } from "lucide-react";

const NAME = "Ghabriel Theo Petra Sagala";

export default function HeroText() {
  return (
    <div className="flex w-full flex-col items-center gap-6 text-center lg:items-start lg:text-left">
      <h1 className="w-full max-w-[13ch] text-balance font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
        {NAME}
      </h1>

      <div className="space-y-2 text-sm sm:text-base">
        <p className="font-medium text-emerald-300">
          Software Engineer · Data Enthusiast
        </p>
        <p className="text-ink-muted">
          React · Node · Next.js · Python · SQL · IoT
        </p>
      </div>

      <div className="space-y-3 text-sm leading-relaxed text-ink-muted sm:text-base">
        <p className="max-w-[52ch] text-left lg:max-w-none">
          I build clean, reliable web and backend products, and I enjoy turning
          messy data into simple, useful views. My focus is software engineering
          that ships: APIs, database design, and interfaces people can use
          without thinking too hard.
        </p>
        <p className="max-w-[52ch] text-left lg:max-w-none">
          I care about data as much as code: how it is collected, stored, and
          shown in a way that helps real decisions. I am always learning, from
          SQL and Python to cloud deployment and IoT.
        </p>
      </div>

      <div className="mt-2 flex w-full flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start">
        <a
          href="#projects"
          className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-medium text-[#050807] transition-colors hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
        >
          Lihat Proyek
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5"
          />
        </a>
        <a
          href="#contact"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Hubungi Saya
        </a>
        <a
          href="/CV.pdf"
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-6 py-3 text-sm font-medium text-emerald-300 transition-colors hover:border-emerald-500/50 hover:bg-emerald-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
        >
          Download CV
        </a>
      </div>
    </div>
  );
}