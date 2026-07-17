"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "./motion/MotionProvider";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
};

type Bolt = {
  points: { x: number; y: number }[];
  life: number;
};

const LINK_DIST = 150;
const MOUSE_RADIUS = 220;
const BASE_PARTICLE_COUNT = 90;

function buildBolt(x1: number, y1: number, x2: number, y2: number) {
  const segments = 9;
  const points: { x: number; y: number }[] = [{ x: x1, y: y1 }];
  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    const jitter = (1 - Math.abs(t - 0.5) * 1.4) * 55 + 10;
    points.push({
      x: x1 + (x2 - x1) * t + (Math.random() - 0.5) * jitter,
      y: y1 + (y2 - y1) * t + (Math.random() - 0.5) * jitter,
    });
  }
  points.push({ x: x2, y: y2 });
  return points;
}

function buildBranch(points: { x: number; y: number }[]) {
  const from = Math.floor(points.length * (0.3 + Math.random() * 0.3));
  const start = points[from];
  const angle = Math.random() * Math.PI * 2;
  const len = 40 + Math.random() * 70;
  return buildBolt(
    start.x,
    start.y,
    start.x + Math.cos(angle) * len,
    start.y + Math.sin(angle) * len,
  );
}

export default function ElectricField({
  fixed = false,
}: {
  /** Render as a fixed full-viewport layer behind everything (the shared
   * global background) instead of absolutely filling its parent. */
  fixed?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { boldness } = useMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    const particles: Particle[] = [];
    const particleCount = Math.max(20, Math.round(BASE_PARTICLE_COUNT * boldness));

    function resize() {
      if (!canvas) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function init() {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.55,
          vy: (Math.random() - 0.5) * 0.55,
          r: Math.random() * 1.6 + 0.6,
        });
      }
    }

    resize();
    init();

    const onResize = () => {
      resize();
      init();
    };
    window.addEventListener("resize", onResize);

    // Track the pointer across the whole page, not just the canvas — the
    // hero text and dimension cards sit on top of it, so listening only on
    // the canvas would make the effect stop responding under the content.
    const onMove = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const point = "touches" in e ? e.touches[0] : e;
      if (!point) return;
      mouse.x = point.clientX - rect.left;
      mouse.y = point.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("touchend", onLeave);

    let raf = 0;
    let flashTimer = 0;
    let flash = 0;
    let boltTimer = 90;
    const bolts: Bolt[] = [];

    function draw() {
      ctx!.fillStyle = "#050505";
      ctx!.fillRect(0, 0, width, height);

      // Soft glow that follows the cursor, so the background reacting to
      // the mouse is obvious even before the particles catch up.
      if (mouse.x > -1000) {
        const glow = ctx!.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          MOUSE_RADIUS,
        );
        glow.addColorStop(0, "rgba(245, 217, 10, 0.07)");
        glow.addColorStop(1, "rgba(245, 217, 10, 0)");
        ctx!.fillStyle = glow;
        ctx!.fillRect(0, 0, width, height);
      }

      flashTimer -= 1;
      if (flashTimer <= 0 && Math.random() < 0.012) {
        flash = 1;
        flashTimer = 30 + Math.random() * 90;
      }
      flash *= 0.9;

      // Electric show: actual lightning bolts strike across the screen
      // regularly, often with a branch, sometimes a second strike too.
      boltTimer -= 1;
      if (boltTimer <= 0) {
        const strike = () => {
          const x1 = Math.random() * width;
          const y1 = -20;
          const x2 = x1 + (Math.random() - 0.5) * width * 0.6;
          const y2 = height * (0.45 + Math.random() * 0.5);
          const main = buildBolt(x1, y1, x2, y2);
          bolts.push({ points: main, life: 1 });
          if (Math.random() < 0.7) {
            bolts.push({ points: buildBranch(main), life: 0.8 });
          }
        };
        strike();
        if (Math.random() < 0.4) strike();
        flash = Math.max(flash, 0.9);
        boltTimer = (90 + Math.random() * 160) / Math.max(0.4, boldness);
      }

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MOUSE_RADIUS) {
          const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
          p.vx += (dx / (dist || 1)) * force * 0.06;
          p.vy += (dy / (dist || 1)) * force * 0.06;
        }

        // gentle continuous jitter so motion never fully settles
        p.vx += (Math.random() - 0.5) * 0.018;
        p.vy += (Math.random() - 0.5) * 0.018;

        p.vx *= 0.99;
        p.vy *= 0.99;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
      }

      for (let i = bolts.length - 1; i >= 0; i--) {
        const bolt = bolts[i];
        ctx!.strokeStyle = `rgba(255, 250, 220, ${bolt.life})`;
        ctx!.shadowColor = "rgba(245, 217, 10, 0.95)";
        ctx!.shadowBlur = 22;
        ctx!.lineWidth = 2;
        ctx!.beginPath();
        bolt.points.forEach((p, idx) => {
          if (idx === 0) ctx!.moveTo(p.x, p.y);
          else ctx!.lineTo(p.x, p.y);
        });
        ctx!.stroke();

        bolt.life *= 0.8;
        if (bolt.life < 0.04) bolts.splice(i, 1);
      }
      ctx!.shadowBlur = 0;

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * (0.16 + flash * 0.5);
            ctx!.strokeStyle = `rgba(245, 217, 10, ${alpha})`;
            ctx!.lineWidth = 0.6;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      for (const p of particles) {
        ctx!.beginPath();
        ctx!.fillStyle = `rgba(217, 169, 0, ${0.7 + flash * 0.3})`;
        ctx!.shadowColor = "rgba(245, 217, 10, 0.8)";
        ctx!.shadowBlur = 6 + flash * 10;
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.shadowBlur = 0;

      raf = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("touchend", onLeave);
    };
    // Re-running on `boldness` change re-inits the particle count and
    // picks up the new lightning frequency (matches the design's "Subtle"
    // toggle reducing amplitude, not just future frames).
  }, [boldness]);

  return (
    <canvas
      ref={canvasRef}
      className={
        fixed
          ? "pointer-events-none fixed inset-0 -z-10 h-full w-full"
          : "pointer-events-none absolute inset-0 -z-10 h-full w-full"
      }
      aria-hidden="true"
    />
  );
}
