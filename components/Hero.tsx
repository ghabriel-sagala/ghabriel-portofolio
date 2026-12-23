import HeroText from "./HeroText";
import HeroDynamicVisual from "./HeroDynamicVisual";

export default function PortfolioHero() {
  return (
    <section
      id="hero"
      className="relative isolate min-h-screen scroll-mt-16 pt-16"
    >
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] w-full max-w-6xl grid-cols-1 items-center justify-between gap-10 px-6 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)] lg:gap-10 lg:py-12">
        <HeroText />

        {/* Dynamic 3D / data visual. Transparent, so the grid and copy stay clear. */}
        <div
          className="pointer-events-none relative mx-auto aspect-square w-full max-w-[360px] lg:mx-0 lg:ml-auto"
          aria-hidden="true"
        >
          <HeroDynamicVisual />
        </div>
      </div>
    </section>
  );
}