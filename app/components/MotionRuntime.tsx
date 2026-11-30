"use client";

import { useEffect } from "react";

/**
 * Single client-side runtime for the portfolio motion layer:
 * - scroll reveal for every [data-reveal] element (fade/slide/zoom on enter, once)
 * - pointer tilt for every [data-tilt] card
 * - hero parallax for [data-parallax="image" | "topo" | "content"] inside #home
 *
 * The motion is always on, as explicitly requested by the site owner; only the
 * pointer effects are limited to devices with a real hover-capable pointer.
 */
export default function MotionRuntime() {
  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    /* ---------------- Scroll reveal ---------------- */
    const pendingReveals = () =>
      Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    const revealObserver: IntersectionObserver = observer;
    pendingReveals().forEach((element) => observer.observe(element));

    let mutationTimer = 0;
    // Belt and braces: some browsers (background tabs, throttled frames) defer
    // IntersectionObserver callbacks, which would leave content invisible.
    // A cheap scroll sweep reveals anything that is already on screen.
    const isInViewport = (element: HTMLElement) => {
      const rect = element.getBoundingClientRect();
      return rect.top < (window.innerHeight || 1) * 0.92 && rect.bottom > 0;
    };
    const show = (element: HTMLElement) => {
      element.classList.add("is-visible");
      revealObserver.unobserve(element);
    };
    const sweep = () => {
      // Read every rect first, then write the classes: no layout thrash.
      const ready = pendingReveals().filter(isInViewport);
      ready.forEach(show);
    };
    // Run the sweep immediately on scroll. It is cheap and cannot get stuck
    // behind a throttled timer in a background tab.
    const queueSweep = () => sweep();
    window.addEventListener("scroll", queueSweep, { passive: true });
    window.addEventListener("resize", queueSweep);

    // Cards are re-mounted when the portfolio filter changes, so new
    // [data-reveal] nodes need to be picked up as well.
    const mutationObserver = new MutationObserver(() => {
      if (mutationTimer) return;
      // A timeout (not requestAnimationFrame) so freshly filtered cards are
      // picked up even when frames are throttled. The short delay lets the
      // browser paint them at their start position first, so they animate in.
      mutationTimer = window.setTimeout(() => {
        mutationTimer = 0;
        pendingReveals().forEach((element) => revealObserver.observe(element));
        sweep();
      }, 40);
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    // Safety net: a page that never renders (background tab, throttled
    // browser) would keep its content invisible. Reveal whatever is on
    // screen after a few seconds so the page can never stay blank.
    const safetyTimer = window.setTimeout(() => {
      pendingReveals().forEach((element) => {
        if (isInViewport(element)) show(element);
      });
    }, 3000);

    /* ---------------- Hero parallax ---------------- */
    const hero = document.getElementById("home");
    const imageLayer = hero?.querySelector<HTMLElement>('[data-parallax="image"]') ?? null;
    const topoLayer = hero?.querySelector<HTMLElement>('[data-parallax="topo"]') ?? null;
    const contentLayer = hero?.querySelector<HTMLElement>('[data-parallax="content"]') ?? null;

    let pointerX = 0;
    let pointerY = 0;

    const paintParallax = () => {
      const viewport = window.innerHeight || 1;
      const progress = Math.min(Math.max(window.scrollY / viewport, 0), 1.15);

      if (imageLayer) {
        imageLayer.style.transform = `translate3d(${(-pointerX * 14).toFixed(2)}px, ${(
          progress * 54 -
          pointerY * 10
        ).toFixed(2)}px, 0) scale(1.07)`;
      }
      if (topoLayer) {
        topoLayer.style.transform = `translate3d(${(pointerX * 26).toFixed(2)}px, ${(
          progress * 120 +
          pointerY * 16
        ).toFixed(2)}px, 0)`;
      }
      if (contentLayer) {
        contentLayer.style.transform = `translate3d(0, ${(progress * -34).toFixed(2)}px, 0)`;
        contentLayer.style.opacity = String(Math.max(1 - progress * 0.7, 0.25));
      }
    };

    // Write the layers immediately: scroll and pointermove are already paced by
    // the browser, and this keeps the parallax alive even when frames are
    // suppressed (occluded window, throttled tab).
    const queueParallax = () => paintParallax();

    const onHeroPointerMove = (event: PointerEvent) => {
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      pointerX = Math.min(Math.max(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1), 1);
      pointerY = Math.min(Math.max(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1), 1);
      queueParallax();
    };

    const parallaxEnabled = Boolean(hero);

    if (parallaxEnabled) {
      window.addEventListener("scroll", queueParallax, { passive: true });
      window.addEventListener("resize", queueParallax);
      if (canHover) {
        hero?.addEventListener("pointermove", onHeroPointerMove, { passive: true });
      }
      paintParallax();
    }

    /* ---------------- Pointer tilt ---------------- */
    let tiltedCard: HTMLElement | null = null;

    const resetTilt = () => {
      if (!tiltedCard) return;
      tiltedCard.classList.remove("is-tilting");
      tiltedCard.style.removeProperty("--tilt-x");
      tiltedCard.style.removeProperty("--tilt-y");
      tiltedCard.style.removeProperty("--tilt-lift");
      tiltedCard = null;
    };

    const onTiltPointerMove = (event: PointerEvent) => {
      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>("[data-tilt]")
          : null;

      if (target !== tiltedCard) {
        resetTilt();
        tiltedCard = target;
        tiltedCard?.classList.add("is-tilting");
      }
      if (!tiltedCard) return;

      const rect = tiltedCard.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;

      tiltedCard.style.setProperty("--tilt-x", `${(-py * 6).toFixed(2)}deg`);
      tiltedCard.style.setProperty("--tilt-y", `${(px * 8).toFixed(2)}deg`);
      tiltedCard.style.setProperty("--tilt-lift", "-6px");
      tiltedCard.style.setProperty("--shine-x", `${((px + 0.5) * 100).toFixed(1)}%`);
      tiltedCard.style.setProperty("--shine-y", `${((py + 0.5) * 100).toFixed(1)}%`);
    };

    const tiltEnabled = canHover;

    if (tiltEnabled) {
      window.addEventListener("pointermove", onTiltPointerMove, { passive: true });
      document.addEventListener("pointerleave", resetTilt);
    }

    return () => {
      revealObserver.disconnect();
      mutationObserver.disconnect();
      window.clearTimeout(safetyTimer);
      window.removeEventListener("scroll", queueSweep);
      window.removeEventListener("resize", queueSweep);
      window.clearTimeout(mutationTimer);
      if (parallaxEnabled) {
        window.removeEventListener("scroll", queueParallax);
        window.removeEventListener("resize", queueParallax);
        hero?.removeEventListener("pointermove", onHeroPointerMove);
      }
      if (tiltEnabled) {
        window.removeEventListener("pointermove", onTiltPointerMove);
        document.removeEventListener("pointerleave", resetTilt);
        resetTilt();
      }
    };
  }, []);

  return null;
}
