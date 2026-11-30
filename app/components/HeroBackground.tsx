"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  alpha: number;
};

const GRID = 44;

/**
 * Always-on hero background:
 * - canvas grid whose dots pulse on a travelling sine wave
 * - particles floating upward at random
 * - two large ambient glow blobs (blue + violet)
 * Animation is time-based and pauses while the hero is off screen.
 */
export default function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let running = true;
    let visible = true;
    let particles: Particle[] = [];

    const spawn = (initial: boolean): Particle => ({
      x: Math.random() * width,
      y: initial ? Math.random() * height : height + 10,
      r: 0.8 + Math.random() * 1.8,
      speed: 14 + Math.random() * 30,
      drift: (Math.random() - 0.5) * 14,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.5,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(Math.min(Math.max((width * height) / 22000, 18), 60));
      particles = Array.from({ length: count }, () => spawn(true));
    };

    let last = performance.now();

    const draw = (now: number) => {
      frame = 0;
      if (!running) return;

      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = now / 1000;

      ctx.clearRect(0, 0, width, height);

      // Faint grid lines
      ctx.strokeStyle = "rgba(141, 144, 160, 0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += GRID) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += GRID) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      // Pulsing dots on grid intersections (sine wave travelling diagonally)
      for (let x = 0; x <= width; x += GRID) {
        for (let y = 0; y <= height; y += GRID) {
          const wave = Math.sin((x + y) * 0.012 - t * 1.6);
          const pulse = (wave + 1) / 2; // 0..1
          const radius = 0.9 + pulse * 1.9;
          const alpha = 0.12 + pulse * 0.5;
          ctx.fillStyle = `rgba(147, 170, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Floating particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.speed * dt;
        p.x += (p.drift + Math.sin(t + p.phase) * 8) * dt;
        if (p.y < -10 || p.x < -10 || p.x > width + 10) {
          particles[i] = spawn(false);
          continue;
        }
        const fade = Math.min(1, Math.max(0, p.y / (height * 0.25)));
        ctx.fillStyle = `rgba(180, 197, 255, ${(p.alpha * fade).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      frame = requestAnimationFrame(draw);
    };

    const start = () => {
      if (!frame && running && visible) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    start();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        start();
      } else if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    visibilityObserver.observe(canvas);

    return () => {
      running = false;
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="glow-blob glow-blob-blue" />
      <div className="glow-blob glow-blob-violet" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
