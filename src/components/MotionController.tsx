import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

const REVEAL_SELECTOR = "main section, main article, .sg-band, .sg-card, [data-reveal]";

/**
 * Progressive scroll-reveal controller across all routes.
 * - Immediately reveals any element already inside or above the viewport.
 * - Respects `prefers-reduced-motion` and SSR (no elements hidden before hydration).
 */
export function MotionController() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    document.documentElement.classList.add("sg-motion-ready");

    let observer: IntersectionObserver | null = null;
    const raf = requestAnimationFrame(() => {
      const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
      if (targets.length === 0) return;

      const viewportThreshold = window.innerHeight * 0.96;

      if (!("IntersectionObserver" in window)) {
        for (const el of targets) {
          el.setAttribute("data-revealed", "true");
        }
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.setAttribute("data-revealed", "true");
              observer?.unobserve(entry.target);
            }
          }
        },
        {
          threshold: 0.06,
          rootMargin: "0px 0px -32px 0px",
        },
      );

      for (const el of targets) {
        el.classList.add("sg-reveal-item");
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportThreshold) {
          el.setAttribute("data-revealed", "true");
        } else {
          observer.observe(el);
        }
      }
    });

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
