import type { CSSProperties } from "react";

export type RevealVariant = "up" | "down" | "left" | "right" | "zoom" | "fade";

/**
 * Opt an element into the scroll-reveal runtime (see MotionRuntime).
 * Spread it before className so it never overrides existing classes:
 *   <h2 {...reveal("up", 80)} className="..." />
 */
export function reveal(variant: RevealVariant = "up", delay = 0) {
  return {
    "data-reveal": variant,
    style: { "--reveal-delay": `${delay}ms` } as CSSProperties,
  };
}
