import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

const REVEAL_SELECTOR = "main section, main article, .sg-band, .sg-card, [data-reveal]";

/**
 * Progressive scroll-reveal + count-up controller across all routes.
 * - Immediately reveals any element already inside or above the viewport.
 * - Animates numeric `.sg-stat-value[data-count]` figures up on reveal.
 * - Respects `prefers-reduced-motion` and SSR (nothing hidden before hydration).
 */
export function MotionController() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reduced motion: reveal everything immediately and let counters land on their
    // final value (the markup already renders the full figure for SSR/crawlers).
    if (prefersReduced) {
      document.documentElement.classList.add("sg-motion-ready");
      return;
    }

    document.documentElement.classList.add("sg-motion-ready");

    const animateCount = (el: HTMLElement) => {
      const target = Number(el.dataset.count ?? el.textContent ?? 0);
      const suffix = el.dataset.suffix ?? "";
      const decimals = el.dataset.decimals ? Number(el.dataset.decimals) : 0;
      const duration = 1500;
      const start = performance.now();
      const ease = (t: number) => 1 - Math.pow(1 - t, 3);
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const value = target * ease(progress);
        el.textContent =
          value.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          }) + (progress === 1 ? suffix : "");
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    let observer: IntersectionObserver | null = null;
    let counterObserver: IntersectionObserver | null = null;
    const raf = requestAnimationFrame(() => {
      const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
      const counters = Array.from(
        document.querySelectorAll<HTMLElement>(".sg-stat-value[data-count], [data-count]"),
      );

      if (!("IntersectionObserver" in window)) {
        for (const el of targets) el.setAttribute("data-revealed", "true");
        for (const el of counters)
          el.textContent = `${el.dataset.count ?? el.textContent}${el.dataset.suffix ?? ""}`;
        return;
      }

      const viewportThreshold = window.innerHeight * 0.96;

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

      counterObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              animateCount(entry.target as HTMLElement);
              counterObserver?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.4 },
      );

      for (const el of targets) {
        el.classList.add("sg-reveal-item");
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportThreshold) el.setAttribute("data-revealed", "true");
        else observer?.observe(el);
      }
      for (const el of counters) counterObserver?.observe(el);

      // Cinematic hero parallax: shift the hero visual layer a few px against
      // the scroll, rAF-throttled and only while the hero is on screen.
      const parallaxEl = document.querySelector<HTMLElement>(".sg-lead-visual");
      if (parallaxEl) {
        let ticking = false;
        const updateParallax = () => {
          ticking = false;
          const y = window.scrollY;
          if (y < 900) parallaxEl.style.setProperty("--sg-parallax", `${y * 0.12}px`);
        };
        parallaxEl.style.setProperty("--sg-parallax", "0px");
        window.addEventListener(
          "scroll",
          () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(updateParallax);
          },
          { passive: true },
        );
        updateParallax();
      }
    });

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      counterObserver?.disconnect();
    };
  }, [pathname]);

  return null;
}
