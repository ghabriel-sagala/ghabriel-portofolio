"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Image from "next/image";

interface BeforeAfterSplitProps {
  afterSrc: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
  // Optional wireframe renderer; if omitted, a CSS wireframe built from card
  // semantics is used so no new data is invented.
  renderWireframe?: (out: { caption: React.ReactNode; title: React.ReactNode; tags: React.ReactNode }) => React.ReactNode;
  caption?: React.ReactNode;
  title?: React.ReactNode;
  tags?: React.ReactNode;
}

export default function BeforeAfterSplit({
  afterSrc,
  afterAlt,
  beforeLabel = "Wireframe",
  afterLabel = "UI",
  className,
  renderWireframe,
  caption,
  title,
  tags,
}: BeforeAfterSplitProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [pos, setPos] = useState(50);

  const setPosFromEvent = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      const rect = hostRef.current?.getBoundingClientRect();
      if (!rect) return;
      const point = "touches" in e ? e.touches[0] : e;
      const x = Math.max(0, Math.min(100, (point.clientX - rect.left) / rect.width * 100));
      setPos(x);
    },
    [],
  );

  const onDown = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      e.preventDefault();
      setDragging(true);
      setPosFromEvent(e);
    },
    [setPosFromEvent],
  );

  const onMove = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (!dragging) return;
      setPosFromEvent(e);
    },
    [dragging, setPosFromEvent],
  );

  const onUp = useCallback(() => {
    setDragging(false);
  }, []);

  useEffect(() => {
    if (!dragging) return;
    const onGlobalMove = (e: MouseEvent | TouchEvent) => {
      if (!dragging) return;
      const rect = hostRef.current?.getBoundingClientRect();
      if (!rect) return;
      const point = "touches" in e ? (e as TouchEvent).touches[0] : (e as MouseEvent);
      const x = Math.max(0, Math.min(100, (point.clientX - rect.left) / rect.width * 100));
      setPos(x);
    };
    const onGlobalUp = () => setDragging(false);
    window.addEventListener("mousemove", onGlobalMove);
    window.addEventListener("mouseup", onGlobalUp);
    window.addEventListener("touchmove", onGlobalMove, { passive: true });
    window.addEventListener("touchend", onGlobalUp);
    return () => {
      window.removeEventListener("mousemove", onGlobalMove);
      window.removeEventListener("mouseup", onGlobalUp);
      window.removeEventListener("touchmove", onGlobalMove);
      window.removeEventListener("touchend", onGlobalUp);
    };
  }, [dragging]);

  const clip = `inset(0 0 0 ${100 - pos}%)`;

  // Default wireframe: clean CSS/SVG derived from the same card semantics, no new data.
  const wireframeChildren =
    renderWireframe ??
    (({ caption, title, tags }: { caption?: React.ReactNode; title?: React.ReactNode; tags?: React.ReactNode }) => (
      <div className="flex h-full flex-col justify-between px-5 pb-4 pt-4 text-white/80">
        {title && (
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-300/70">
              {beforeLabel}
            </span>
            {title}
          </div>
        )}
        {caption && (
          <p className="max-w-[26rem] text-sm leading-relaxed text-white/60">
            {caption}
          </p>
        )}
        {tags && (
          <div className="flex flex-wrap gap-2">
            {tags}
          </div>
        )}
        {/* Minimal wireframe schematic behind the content */}
        <div className="absolute inset-0 flex items-end justify-center pb-4 pointer-events-none" aria-hidden="true">
          <div className="relative aspect-[16/9] w-[70%] rounded-lg border border-emerald-500/20 bg-black/40 p-3">
            <div className="flex h-full w-full flex-col justify-center gap-2 text-[10px] font-mono uppercase tracking-wider text-emerald-300/60">
              <span className="flex h-3 w-24 rounded-full bg-emerald-500/10 border border-emerald-500/20" />
              <span className="flex h-2 w-32 rounded-full bg-emerald-500/8 border border-emerald-500/15" />
              <span className="flex h-2 w-20 rounded-full bg-emerald-500/8 border border-emerald-500/15" />
            </div>
          </div>
        </div>
      </div>
    ));

  return (
    <div
      ref={hostRef}
      className={`relative overflow-hidden rounded-xl ${className ?? ""}`}
      style={{ touchAction: "none" }}
      role="group"
      aria-label={`${beforeLabel} to ${afterLabel} comparison slider`}
    >
      {/* BEFORE layer (wireframe) */}
      <div
        className="absolute inset-0 z-0"
        style={{ clipPath: "none", WebkitClipPath: "none" }}
      >
        {wireframeChildren({
          caption,
          title,
          tags,
        })}
      </div>

      {/* AFTER layer (real UI) */}
      <div className="absolute inset-0 z-0 overflow-hidden" style={{ clipPath: clip, WebkitClipPath: clip }}>
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
          loading="lazy"
          draggable={false}
        />
      </div>

      {/* Slider handle */}
      <div
        className="absolute top-0 bottom-0 w-0.5 cursor-ew-resize touch-none z-10"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
        onMouseDown={onDown}
        onTouchStart={(e) => onDown(e)}
        aria-hidden="true"
      >
        <div className="absolute -left-0.5 -top-3 -bottom-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#34D399] shadow-[0_0_12px_#34D399]">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[#050807]"
            aria-hidden="true"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </div>
      </div>

      {/* Hints */}
      <div
        className="pointer-events-none absolute left-3 top-3 z-10 rounded-sm bg-black/50 px-2 py-1 text-[11px] font-mono text-emerald-300/90"
        aria-hidden="true"
      >
        {beforeLabel}
      </div>
      <div
        className="pointer-events-none absolute right-3 top-3 z-10 rounded-sm bg-black/50 px-2 py-1 text-[11px] font-mono text-emerald-300/90"
        style={{ opacity: pos > 6 ? 1 : 0 }}
        aria-hidden="true"
      >
        {afterLabel}
      </div>
    </div>
  );
}
