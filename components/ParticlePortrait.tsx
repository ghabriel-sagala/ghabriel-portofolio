"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Image from "next/image";

interface ParticlePortraitProps {
  source: string;
  alt: string;
  className?: string;
  maxParticles?: number;
  reduceMotion?: boolean;
  effectsOn?: boolean;
}

// Near-black obsidian target; tuned to the portfolio theme.
const OBSIDIAN = { r: 5, g: 8, b: 7 };

export default function ParticlePortrait({
  source,
  alt,
  className,
  maxParticles = 900,
  reduceMotion = false,
  effectsOn = false,
}: ParticlePortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [ready, setReady] = useState(false);

  // Draw a single particle frame
  const drawFrame = useCallback((dots: ImageData, ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    const count = Math.min(maxParticles, dots.width * dots.height);
    const step = Math.max(1, Math.round((dots.width * dots.height) / count));
    ctx.clearRect(0, 0, w, h);

    const mouseX = 0.5;
    const mouseY = 0.5;

    for (let i = 0; i < count; i++) {
      const px = (i * step) % dots.width;
      const py = Math.floor((i * step) / dots.width);
      const idx = (py * dots.width + px) * 4;
      const dr = dots.data[idx] - OBSIDIAN.r;
      const dg = dots.data[idx + 1] - OBSIDIAN.g;
      const db = dots.data[idx + 2] - OBSIDIAN.b;
      const lum = (dr * 0.299 + dg * 0.587 + db * 0.114) / 255;

      const seed = (px * 73 + py * 131) & 0xff;
      const driftX = Math.sin((t * 0.0012) + seed * 0.01) * 0.6;
      const driftY = Math.cos((t * 0.0009) + seed * 0.01) * 0.6;
      const mx = (px / w - mouseX) * 0.15 + driftX;
      const my = (py / h - mouseY) * 0.15 + driftY;

      const alpha = Math.max(0.04, Math.min(1, lum * 0.9 + 0.06));
      const size = 1.2 + lum * 1.6;

      ctx.fillStyle = `rgba(16,185,129,${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(
        px + mx * w * 0.5,
        py + my * h * 0.5,
        Math.max(0.5, size),
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  }, [maxParticles]);

  useEffect(() => {
    if (!effectsOn || reduceMotion) {
      setReady(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true, willReadFrequently: true });
    if (!ctx) return;

    // Size canvas to container
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Load image, sample pixels
    const img = document.createElement("img");
    img.crossOrigin = "anonymous";
    img.src = source;

    img.onload = () => {
      imageRef.current = img;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      setReady(true);
    };

    img.onerror = () => {
      // Fallback: draw a soft gradient mask so the layer still reads as a portrait.
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, "rgba(16,185,129,0.12)");
      g.addColorStop(1, "rgba(5,8,7,0.9)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      setReady(true);
    };

    // Animation loop
    let frame = 0;
    const loop = () => {
      if (!ready || !imageRef.current) {
        rafRef.current = requestAnimationFrame(loop);
        return;
      }
      const dots = ctx.getImageData(0, 0, canvas.width, canvas.height);
      drawFrame(dots, ctx, canvas.width, canvas.height, frame);
      frame += 1;
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      ro.disconnect();
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [effectsOn, reduceMotion, source, drawFrame]);

  // Pause when offscreen
  useEffect(() => {
    if (!effectsOn || reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          // Resume by letting loop run (no extra work needed).
        } else {
          // Save CPU: cancel the raf until we re-enter.
          if (rafRef.current != null) {
            cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
          }
        }
      },
      { threshold: 0.1 },
    );
    io.observe(canvas);
    return () => io.disconnect();
  }, [effectsOn, reduceMotion]);

  // Reveal real image on hover/click
  const toggleReveal = useCallback(() => {
    setRevealed((prev) => !prev);
  }, []);

  return (
    <div
      className={`relative overflow-hidden ${className ?? ""}`}
      aria-hidden={false}
      title={alt}
    >
      {/* Particle canvas layer */}
      {effectsOn && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          style={{ display: ready ? "block" : "none" }}
          aria-hidden="true"
        />
      )}

      {/* Real image, shown when revealed */}
      <Image
        ref={imageRef as unknown as React.RefObject<HTMLImageElement>}
        src={source}
        alt={alt}
        fill
        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 420px, 480px"
        className={`object-cover object-center transition-opacity ${
          revealed ? "opacity-100" : "opacity-0"
        }`}
        style={{ transition: "opacity 0.4s ease-out" }}
        onClick={toggleReveal}
        role="button"
        aria-pressed={revealed}
        aria-label={`Show full photo of ${alt}. Press again to return to particle view.`}
      />

      {/* Hide particles when viewer wants the real photo */}
      {revealed && (
        <div className="pointer-events-none absolute inset-0 bg-obsidian/50" aria-hidden="true" />
      )}

      {/* Hover affordance */}
      {effectsOn && !revealed && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[10px] font-mono uppercase tracking-widest text-emerald-300/60 mix-blend-overlay select-none">
          hover to reveal
        </span>
      )}
    </div>
  );
}
