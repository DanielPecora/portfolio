"use client";

import { useEffect } from "react";

/**
 * Drives the scroll effects with ONE IntersectionObserver:
 * - `[data-reveal]` elements get `data-revealed` when they enter the viewport
 *   (CSS handles the fade/translate and the stagger via `--i`).
 * - `.trace-row` sections get `data-lit` so their gutter node lights up.
 * Nothing is hidden unless an inline script set `html[data-motion="on"]`
 * (skipped under prefers-reduced-motion), so this is pure enhancement.
 */
export function ScrollEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const targets = document.querySelectorAll<HTMLElement>(
      "[data-reveal], .trace-row",
    );

    if (root.dataset.motion !== "on" || !("IntersectionObserver" in window)) {
      // No motion: make sure nothing depends on the observer.
      targets.forEach((el) => {
        el.setAttribute(el.hasAttribute("data-reveal") ? "data-revealed" : "data-lit", "");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          if (el.hasAttribute("data-reveal")) {
            el.setAttribute("data-revealed", "");
            observer.unobserve(el);
          } else {
            el.setAttribute("data-lit", "");
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
