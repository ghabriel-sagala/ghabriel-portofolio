import Image from "next/image";
import HeroText from "./HeroText";

export default function PortfolioHero() {
  return (
    <section
      id="hero"
      className="relative isolate min-h-screen scroll-mt-16 pt-16"
    >
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] w-full max-w-6xl grid-cols-1 items-center justify-between gap-10 px-6 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)] lg:gap-10 lg:py-12">
        <HeroText />

        <div className="relative mx-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-3xl border border-emerald-500/25 bg-[#0A0F0D] lg:mx-0 lg:ml-auto">
          <Image
            src="/profile.jpg"
            alt="Ghabriel Theo Petra Sagala"
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1023px) 360px, 360px"
            className="object-cover object-top"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
