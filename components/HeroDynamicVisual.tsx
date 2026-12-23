"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

/**
 * HeroDynamicVisual
 *
 * Canvas 2D render of a low-poly wireframe globe / network sphere with
 * floating particles and data streams. The 3D is a hand-rolled projection,
 * so there is no heavy 3D library and no server-side canvas dependency.
 *
 * The visual is transparent, so the dark emerald grid behind it stays visible.
 * Mouse position creates a subtle parallax / tilt.
 */

const W = 384;
const H = 384;

type Point = {
  x: number;
  y: number;
  z: number;
  radius: number;
};

type LinkPair = [number, number];

function buildSphere(radius: number, segments: number): Point[] {
  const points: Point[] = [];
  for (let i = 0; i <= segments; i += 1) {
    const theta = (i / segments) * Math.PI;
    for (let j = 0; j < segments; j += 1) {
      const phi = (j / segments) * Math.PI * 2;
      points.push({
        x: Math.sin(theta) * Math.cos(phi) * radius,
        y: Math.cos(theta) * radius,
        z: Math.sin(theta) * Math.sin(phi) * radius,
        radius: 1,
      });
    }
  }
  return points;
}

// Edges across the sphere, used as the data connections.
const EDGES: LinkPair[] = [
  [0, 1],
  [0, 4],
  [0, 6],
  [1, 2],
  [1, 5],
  [2, 3],
  [2, 7],
  [3, 4],
  [3, 8],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 9],
  [9, 10],
  [10, 11],
  [11, 0],
  [1, 8],
  [2, 9],
  [3, 10],
  [4, 11],
  [5, 0],
  [6, 1],
  [7, 2],
];

function project(
  p: Point,
  camDistance: number,
  rx: number,
  ry: number,
  width: number,
  height: number,
) {
  // Rotate around X then Y (cheap hand-rolled 3D).
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);

  const x1 = p.x * cosX - p.z * sinX;
  const z1 = p.x * sinX + p.z * cosX;
  const y1 = p.y;
  const y2 = y1 * cosY - z1 * sinY;
  const z2 = y1 * sinY + z1 * cosY;

  const camZ = camDistance + z2;
  const scale = (2 / camZ) * Math.min(width, height) * 0.5;
  return {
    x: width / 2 + x1 * scale,
    y: height / 2 - y2 * scale,
    depth: 1 / camZ,
    radius: p.radius,
  };
}

export default function HeroDynamicVisual() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotionPreference();
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const sphere = buildSphere(150, 9);

    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;

    const handleMove = (event: PointerEvent) => {
      pointerRef.current.x = event.clientX;
      pointerRef.current.y = event.clientY;
    };

    const render = (elapsed: number) => {
      ctx.clearRect(0, 0, W, H);

      const centerX = W / 2;
      const centerY = H / 2;
      const baseRadius = 132;

      const driftX = Math.sin(elapsed * 0.00035) * 6;
      const driftY = Math.cos(elapsed * 0.00028) * 4;
      const mx = (pointerRef.current.x / Math.max(1, window.innerWidth) - 0.5) * 18;
      const my = (pointerRef.current.y / Math.max(1, window.innerHeight) - 0.5) * 18;
      targetRotY += (mx - targetRotY) * 0.02;
      targetRotX += (my - targetRotX) * 0.02;
      currentRotX += (targetRotX - currentRotX) * 0.06;
      currentRotY += (targetRotY - currentRotY) * 0.06;

      const rx = currentRotX + Math.sin(elapsed * 0.0006) * 0.18;
      const ry = currentRotY + Math.cos(elapsed * 0.00045) * 0.12;

      // Outer data streams: small dots orbiting on tilted rings.
      ctx.save();
      ctx.translate(centerX + driftX, centerY + driftY);
      ctx.rotate(0.5);

      for (let ring = 0; ring < 3; ring += 1) {
        const ringRadius = baseRadius * (1.15 + ring * 0.18);
        ctx.beginPath();
        ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = ring === 0 ? "rgba(16,185,129,0.16)" : "rgba(20,184,166,0.08)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      const streamCount = 34;
      for (let i = 0; i < streamCount; i += 1) {
        const speed = 0.00035 + (i % 5) * 0.00006;
        const angle = elapsed * speed + (i / streamCount) * Math.PI * 2;
        const ring = i % 3;
        const radius = baseRadius * (1.15 + ring * 0.18);
        const spin = 1 + Math.sin(elapsed * 0.001 + i) * 0.05;
        const x = Math.cos(angle) * radius * spin;
        const y = Math.sin(angle) * radius * spin * 0.42;
        const alpha = 0.25 + ((i % 7) / 7) * 0.6;
        ctx.fillStyle = `rgba(16,185,129,${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.1 + (i % 3) * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Center wireframe globe.
      const projected = sphere.map((p) => project(p, 0, rx, ry, W, H));

      const edges = EDGES.map(([a, b]) => {
        const pa = projected[a];
        const pb = projected[b];
        return { pa, pb, depth: pa.depth + pb.depth };
      });
      edges.sort((first, second) => second.depth - first.depth);

      for (const edge of edges) {
        ctx.beginPath();
        ctx.moveTo(edge.pa.x, edge.pa.y);
        ctx.lineTo(edge.pb.x, edge.pb.y);
        const alpha = Math.min(1, Math.max(0, (edge.depth - 0.35) * 2.2));
        ctx.strokeStyle = `rgba(16,185,129,${(alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      for (const p of projected) {
        const alpha = Math.min(1, (p.depth - 0.3) * 2.4);
        if (alpha <= 0) continue;
        const size = 1.1 + p.radius * 1.4;
        ctx.fillStyle = `rgba(52,211,153,${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      // Floating code / structure fragments with a slow vertical bob.
      ctx.save();
      ctx.translate(centerX, centerY);
      const fragments = [
        { x: -236, y: -150, text: "if (x > 0)", size: 9, delay: 0.0 },
        { x: 214, y: -110, text: "await x()", size: 9, delay: 1.7 },
        { x: -250, y: 132, text: "{ }", size: 11, delay: 3.1 },
        { x: 238, y: 150, text: "0101", size: 9, delay: 4.2 },
        { x: 0, y: -228, text: "◉", size: 10, delay: 2.4 },
        { x: -120, y: 218, text: "∑", size: 11, delay: 5.0 },
      ];

      for (const fragment of fragments) {
        const bob = Math.sin(elapsed * 0.0006 + fragment.delay) * 8;
        const flicker = 0.35 + 0.25 * Math.sin(elapsed * 0.0014 + fragment.delay * 2);
        ctx.globalAlpha = flicker;
        ctx.font = `${fragment.size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.fillStyle = "#10B981";
        ctx.fillText(fragment.text, fragment.x, fragment.y + bob);
      }
      ctx.restore();

      // Radial fade so the edges melt into the dark grid.
      const fade = ctx.createRadialGradient(
        centerX,
        centerY,
        baseRadius * 0.45,
        centerX,
        centerY,
        baseRadius * 1.55,
      );
      fade.addColorStop(0, "rgba(5,8,7,0)");
      fade.addColorStop(0.65, "rgba(5,8,7,0)");
      fade.addColorStop(1, "rgba(5,8,7,0.92)");
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "source-over";

      rafRef.current = requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });

    if (reducedMotion) {
      render(0);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    } else {
      rafRef.current = requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener("pointermove", handleMove);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [reducedMotion]);

  return (
    <div
      className="pointer-events-none flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        className="h-full w-full"
        style={{ aspectRatio: "1 / 1" }}
      />
    </div>
  );
}