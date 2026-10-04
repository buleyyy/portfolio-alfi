"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight, FiX, FiZoomIn, FiZoomOut } from "react-icons/fi";

export interface LightboxImage {
  src: string;
  alt: string;
}

interface LightboxProps {
  images: LightboxImage[];
  index: number;
  onIndexChange: (i: number) => void;
  onClose: () => void;
}

const MAX_SCALE = 4;
const TAP_ZOOM = 2.5;
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

const btnStyle = {
  background: "rgba(9,11,26,0.85)",
  border: "1px solid var(--border-medium)",
  color: "var(--text-primary)",
} as const;

// Reusable full-screen photo viewer (any jpg / jpeg / png / jfif served via next/image).
// - fade + scale open/close, crossfade between photos
// - tap / wheel / pinch zoom around the touch point, drag to pan
// - swipe left/right to change photo, arrows + Esc on keyboard
// - rendered in a portal so parent transforms can't trap `position: fixed`
export default function Lightbox({ images, index, onIndexChange, onClose }: LightboxProps) {
  const total = images.length;
  const multi = total > 1;
  const active = images[index];

  const [shown, setShown] = useState(false);
  const [view, setView] = useState({ s: 1, x: 0, y: 0 });
  const [dragX, setDragX] = useState(0);
  const [interacting, setInteracting] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({ startDist: 1, startScale: 1, moved: 0 });

  // Open animation + focus
  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    closeBtnRef.current?.focus();
    return () => {
      cancelAnimationFrame(raf);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  // Reset zoom whenever the photo changes
  useEffect(() => {
    setView({ s: 1, x: 0, y: 0 });
    setDragX(0);
  }, [index]);

  const close = useCallback(() => {
    setShown(false);
    closeTimer.current = setTimeout(onClose, 220);
  }, [onClose]);

  const go = useCallback(
    (delta: number) => {
      if (!multi) return;
      onIndexChange((index + delta + total) % total);
    },
    [index, multi, onIndexChange, total]
  );

  // Keyboard + scroll lock
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [close, go]);

  // ---- zoom / pan math ----
  const limits = (s: number) => {
    const st = stageRef.current;
    const im = imgRef.current;
    if (!st || !im) return { mx: 0, my: 0 };
    return {
      mx: Math.max(0, (im.offsetWidth * s - st.clientWidth) / 2),
      my: Math.max(0, (im.offsetHeight * s - st.clientHeight) / 2),
    };
  };

  const apply = (s: number, x: number, y: number) => {
    const ns = clamp(s, 1, MAX_SCALE);
    if (ns === 1) return setView({ s: 1, x: 0, y: 0 });
    const { mx, my } = limits(ns);
    setView({ s: ns, x: clamp(x, -mx, mx), y: clamp(y, -my, my) });
  };

  // Zoom so the point under (cx, cy) stays put
  const zoomAt = (cx: number, cy: number, target: number) => {
    const st = stageRef.current;
    if (!st) return;
    const r = st.getBoundingClientRect();
    const px = cx - (r.left + r.width / 2);
    const py = cy - (r.top + r.height / 2);
    const ns = clamp(target, 1, MAX_SCALE);
    const k = ns / view.s;
    apply(ns, px - k * (px - view.x), py - k * (py - view.y));
  };

  const zoomCenter = () => {
    const st = stageRef.current;
    if (!st) return;
    const r = st.getBoundingClientRect();
    if (view.s > 1) apply(1, 0, 0);
    else zoomAt(r.left + r.width / 2, r.top + r.height / 2, TAP_ZOOM);
  };

  // ---- pointer gestures ----
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setInteracting(true);
    const g = gesture.current;
    if (pointers.current.size === 1) g.moved = 0;
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      g.startDist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      g.startScale = view.s;
      g.moved = 99;
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = pointers.current.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x;
    const dy = e.clientY - p.y;
    p.x = e.clientX;
    p.y = e.clientY;
    const g = gesture.current;

    if (pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, g.startScale * (d / g.startDist));
      return;
    }

    g.moved += Math.abs(dx) + Math.abs(dy);
    if (view.s > 1) apply(view.s, view.x + dx, view.y + dy);
    else if (multi) setDragX((v) => v + dx);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size > 0) return;
    setInteracting(false);

    const g = gesture.current;
    if (g.moved < 8) {
      // Tap: on the photo toggles zoom, on empty space closes
      const r = imgRef.current?.getBoundingClientRect();
      const inside =
        !!r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) close();
      else if (view.s > 1) apply(1, 0, 0);
      else zoomAt(e.clientX, e.clientY, TAP_ZOOM);
    } else if (view.s === 1 && Math.abs(dragX) > 70) {
      go(dragX < 0 ? 1 : -1);
    } else if (view.s < 1.05) {
      apply(1, 0, 0);
    }
    setDragX(0);
  };

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    zoomAt(e.clientX, e.clientY, view.s * (e.deltaY < 0 ? 1.2 : 1 / 1.2));
  };

  const motion = interacting ? "none" : `transform 380ms ${EASE}`;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={active.alt}
      className="fixed inset-0 z-[300] flex flex-col select-none"
      style={{
        background: "rgba(3,4,10,0.95)",
        opacity: shown ? 1 : 0,
        transition: `opacity 220ms ${EASE}`,
      }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3">
        <p className="meta truncate">
          {multi && (
            <>
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              <span className="hidden sm:inline"> · </span>
            </>
          )}
          <span className="hidden sm:inline">{active.alt}</span>
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={zoomCenter}
            aria-label={view.s > 1 ? "Fit to screen" : "Zoom in"}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={btnStyle}
          >
            {view.s > 1 ? <FiZoomOut size={17} /> : <FiZoomIn size={17} />}
          </button>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={close}
            aria-label="Close"
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={btnStyle}
          >
            <FiX size={18} />
          </button>
        </div>
      </div>

      {/* Stage */}
      <div
        ref={stageRef}
        className="relative flex-1 min-h-0 flex items-center justify-center overflow-hidden"
        style={{
          touchAction: "none",
          cursor: view.s > 1 ? (interacting ? "grabbing" : "grab") : "zoom-in",
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
      >
        <div
          style={{
            transform: `translate3d(${dragX}px, 0, 0) scale(${shown ? 1 : 0.96})`,
            transition: interacting ? "none" : `transform 380ms ${EASE}`,
          }}
        >
          <div key={active.src} style={{ animation: "fadeIn 380ms var(--ease-out) both" }}>
            <Image
              ref={imgRef}
              src={active.src}
              alt={active.alt}
              width={0}
              height={0}
              sizes="200vw"
              quality={100}
              draggable={false}
              className="block w-auto h-auto max-w-[100vw] max-h-[calc(100dvh-8rem)] object-contain"
              style={{
                transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.s})`,
                transition: motion,
                willChange: "transform",
              }}
            />
          </div>
        </div>

        {/* Warm the cache for neighbouring photos so changing slides is instant */}
        {multi &&
          [1, -1].map((d) => {
            const n = images[(index + d + total) % total];
            return (
              <Image
                key={`pre-${n.src}`}
                src={n.src}
                alt=""
                aria-hidden="true"
                width={0}
                height={0}
                sizes="200vw"
                quality={100}
                loading="eager"
                className="absolute w-px h-px opacity-0 pointer-events-none"
              />
            );
          })}
      </div>

      {/* Prev / next */}
      {multi && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full items-center justify-center backdrop-blur-sm transition-transform hover:-translate-x-0.5"
            style={btnStyle}
          >
            <FiChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next photo"
            className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full items-center justify-center backdrop-blur-sm transition-transform hover:translate-x-0.5"
            style={btnStyle}
          >
            <FiChevronRight size={20} />
          </button>
        </>
      )}

      <p className="meta text-center px-4 py-3">
        {multi ? "Swipe or arrows to browse · " : ""}Tap or pinch to zoom · Esc to close
      </p>
    </div>,
    document.body
  );
}
