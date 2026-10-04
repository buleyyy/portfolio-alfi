"use client";

import { useState } from "react";
import Image from "next/image";
import { FiMaximize2 } from "react-icons/fi";
import Lightbox from "@/components/ui/Lightbox";

// Thumbnail grid whose photos open in the shared Lightbox.
export default function PhotoGrid({ photos, label }: { photos: string[]; label: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const images = photos.map((src, i) => ({ src, alt: `${label} — photo ${i + 1}` }));

  return (
    <>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {photos.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Expand ${images[i].alt}`}
            className="group relative aspect-[4/3] rounded-[var(--radius-sm)] overflow-hidden cursor-zoom-in"
            style={{ border: "1px solid var(--border-subtle)" }}
          >
            <Image
              src={src}
              alt={images[i].alt}
              fill
              sizes="(min-width: 768px) 280px, 33vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
            <span
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "rgba(5,6,15,0.45)" }}
              aria-hidden="true"
            >
              <FiMaximize2 size={16} />
            </span>
          </button>
        ))}
      </div>

      {open !== null && (
        <Lightbox
          images={images}
          index={open}
          onIndexChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
