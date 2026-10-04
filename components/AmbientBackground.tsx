"use client";

import { useEffect, useRef } from "react";

// Fixed, non-interactive layer behind the page:
// - three large gradient blobs that drift slowly (CSS only)
// - one soft glow that eases toward the cursor (fine pointers only)
// Both are disabled/frozen for prefers-reduced-motion.
export default function AmbientBackground() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !finePointer) return;

    let tx = window.innerWidth * 0.7;
    let ty = window.innerHeight * 0.3;
    let x = tx;
    let y = ty;
    let raf = 0;
    let shown = false;

    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      if (glow.current) {
        glow.current.style.transform = `translate3d(${x - 320}px, ${y - 320}px, 0)`;
      }
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!shown && glow.current) {
        glow.current.style.opacity = "1";
        shown = true;
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="ambient-bg">
      <div className="ambient-blob ambient-blob-a" />
      <div className="ambient-blob ambient-blob-b" />
      <div className="ambient-blob ambient-blob-c" />
      <div ref={glow} className="ambient-glow" />
    </div>
  );
}
