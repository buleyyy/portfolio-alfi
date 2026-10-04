"use client";

import { useState } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight, FiMaximize2 } from "react-icons/fi";
import Lightbox from "@/components/ui/Lightbox";

interface GalleryImage {
  src: string;
  alt: string;
}

const images: GalleryImage[] = [
  { src: "/projects/ali/LoginPage.png", alt: "Ali Nursery — customer login page" },
  { src: "/projects/ali/HomePage.png", alt: "Ali Nursery — customer homepage" },
  { src: "/projects/ali/ProductPage.png", alt: "Ali Nursery — product listing page" },
  { src: "/projects/ali/CheckoutPage.png", alt: "Ali Nursery — checkout page" },
  { src: "/projects/ali/OrderTrackingPage.png", alt: "Ali Nursery — order tracking page" },
  { src: "/projects/ali/DashboardAdminPage.png", alt: "Ali Nursery — admin dashboard overview" },
  { src: "/projects/ali/AdminManageOrders.png", alt: "Ali Nursery — admin order management" },
  { src: "/projects/ali/SalesReportAdmin.png", alt: "Ali Nursery — admin sales report" },
];

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const DEFAULT_RATIO = 0.625; // height / width until a screenshot reports its real size
const MIN_RATIO = 0.4;
const MAX_RATIO = 0.75;

const roundBtn = {
  background: "rgba(9,11,26,0.85)",
  border: "1px solid var(--border-medium)",
  color: "var(--text-primary)",
} as const;

export default function AliNurseryGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const active = images[activeIndex];

  const go = (delta: number) => setActiveIndex((i) => (i + delta + images.length) % images.length);

  // Record each screenshot's real aspect ratio as soon as any copy of it loads
  const record = (src: string, el: HTMLImageElement) => {
    if (!el.naturalWidth) return;
    const r = el.naturalHeight / el.naturalWidth;
    setRatios((prev) => (prev[src] ? prev : { ...prev, [src]: r }));
  };

  const ratio = Math.min(MAX_RATIO, Math.max(MIN_RATIO, ratios[active.src] ?? DEFAULT_RATIO));

  return (
    <div className="w-full">
      {/* Main preview — height eases to each screenshot's own proportions, photos crossfade */}
      <div className="relative">
        <div
          className="relative w-full rounded-[var(--radius-lg)] overflow-hidden"
          style={{
            height: 0,
            paddingBottom: `${ratio * 100}%`,
            transition: `padding-bottom 650ms ${EASE}`,
            border: "1px solid var(--border-medium)",
            boxShadow: "var(--shadow-lg)",
            background: "var(--bg-elevated-2)",
          }}
          onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStart === null) return;
            const dx = e.changedTouches[0].clientX - touchStart;
            setTouchStart(null);
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          }}
        >
          {images.map((img, i) => {
            const isActive = i === activeIndex;
            return (
              <Image
                key={img.src}
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 900px, 100vw"
                quality={100}
                priority={i === 0}
                aria-hidden={!isActive}
                onLoad={(e) => record(img.src, e.currentTarget)}
                className="object-contain pointer-events-none"
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? "scale(1)" : "scale(1.02)",
                  transition: `opacity 650ms ${EASE}, transform 900ms ${EASE}`,
                  willChange: "opacity, transform",
                }}
              />
            );
          })}

          <button
            type="button"
            onClick={() => setLightbox(true)}
            aria-label={`Expand: ${active.alt}`}
            className="group absolute inset-0 w-full h-full cursor-zoom-in"
          >
            <span
              className="meta absolute bottom-3 right-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-[var(--radius-sm)] backdrop-blur-sm transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100"
              style={roundBtn}
            >
              <FiMaximize2 size={12} />
              Tap to expand
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous screenshot"
          className="hidden sm:flex absolute top-1/2 -left-5 -translate-y-1/2 w-10 h-10 rounded-full items-center justify-center backdrop-blur-sm transition-transform hover:-translate-x-0.5 hover:scale-105"
          style={roundBtn}
        >
          <FiChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next screenshot"
          className="hidden sm:flex absolute top-1/2 -right-5 -translate-y-1/2 w-10 h-10 rounded-full items-center justify-center backdrop-blur-sm transition-transform hover:translate-x-0.5 hover:scale-105"
          style={roundBtn}
        >
          <FiChevronRight size={18} />
        </button>
      </div>

      {/* Dot pagination */}
      <div className="mt-4 flex justify-center gap-1.5">
        {images.map((img, i) => (
          <button
            key={`dot-${img.alt}`}
            type="button"
            onClick={() => setActiveIndex(i)}
            aria-label={`Go to screenshot ${i + 1}`}
            aria-current={i === activeIndex}
            className="rounded-full"
            style={{
              width: i === activeIndex ? "18px" : "6px",
              height: "6px",
              background: i === activeIndex ? "var(--accent-cyan)" : "var(--border-medium)",
              transition: `width 400ms ${EASE}, background-color 300ms ${EASE}`,
            }}
          />
        ))}
      </div>

      {/* Thumbnail strip */}
      <div className="mt-4 grid grid-cols-4 sm:grid-cols-8 gap-2.5">
        {images.map((img, i) => (
          <button
            key={img.alt}
            type="button"
            onClick={() => setActiveIndex(i)}
            aria-label={`Show ${img.alt}`}
            aria-pressed={i === activeIndex}
            className="relative aspect-[16/10] rounded-[var(--radius-sm)] overflow-hidden"
            style={{
              border:
                i === activeIndex
                  ? "1.5px solid var(--accent-cyan)"
                  : "1px solid var(--border-subtle)",
              opacity: i === activeIndex ? 1 : 0.55,
              transition: `opacity 400ms ${EASE}, border-color 400ms ${EASE}, transform 400ms ${EASE}`,
              transform: i === activeIndex ? "translateY(-2px)" : "none",
            }}
          >
            <Image
              src={img.src}
              alt=""
              fill
              sizes="160px"
              quality={90}
              onLoad={(e) => record(img.src, e.currentTarget)}
              className="object-cover object-top"
            />
          </button>
        ))}
      </div>

      {lightbox && (
        <Lightbox
          images={images}
          index={activeIndex}
          onIndexChange={setActiveIndex}
          onClose={() => setLightbox(false)}
        />
      )}
    </div>
  );
}
