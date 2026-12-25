import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

const REVEAL_SELECTOR =
  "main section, main article, .sg-band, .sg-card, [data-reveal]";

/**
 * Progressive scroll-reveal + count-up controller across all routes.
 * Enhanced with parallax edge detection and section-based opacity.
 */
export function MotionController() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      document.documentElement.classList.add("sg-motion-ready");
      return;
    }

    document.documentElement.classList.add("sg-motion-ready");

    const animateCount = (el: HTMLElement) => {
      const target = Number(el.dataset.count ?? el.textContent ?? 0);
      const suffix = el.dataset.suffix ?? "";
      const decimals = el.dataset.decimals ? Number(el.dataset.decimals) : 0;
      const duration = 1800;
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
      const targets = Array.from(
        document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
      );
      const counters = Array.from(
        document.querySelectorAll<HTMLElement>(
          ".sg-stat-value[data-count], [data-count]"
        )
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
              // Trigger child stagger reveals
              const staggerItems = entry.target.querySelectorAll(
                '[data-stagger] > *'
              );
              staggerItems.forEach((child, i) => {
                const el = child as HTMLElement;
                el.style.transitionDelay = `${0.06 * i}s`;
                el.setAttribute("data-revealed", "true");
              });
              observer?.unobserve(entry.target);
            }
          }
        },
        {
          threshold: 0.06,
          rootMargin: "0px 0px -40px 0px",
        }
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
        { threshold: 0.4 }
      );

      for (const el of targets) {
        el.classList.add("sg-reveal-item");
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportThreshold) {
          el.setAttribute("data-revealed", "true");
        } else {
          observer?.observe(el);
        }
      }
      for (const el of counters) counterObserver?.observe(el);

      // Enhanced hero parallax with edge detection
      const parallaxEl = document.querySelector<HTMLElement>(".sg-lead-visual");
      if (parallaxEl) {
        let ticking = false;
        const updateParallax = () => {
          ticking = false;
          const y = window.scrollY;
          const heroHeight =
            parallaxEl.parentElement?.offsetHeight ?? 800;
          // Only parallax while hero is visible
          if (y <= heroHeight * 0.9) {
            parallaxEl.style.setProperty(
              "--sg-parallax",
              `${y * 0.1}px`
            );
            // Fade hero content based on scroll position
            const heroCopy = parallaxEl.querySelector(
              ".sg-lead-inner"
            ) as HTMLElement;
            if (heroCopy && y > 100) {
              const opacity = Math.max(0, 1 - (y - 100) / (heroHeight * 0.5));
              heroCopy.style.opacity = String(opacity);
            }
          }
        };
        parallaxEl.style.setProperty("--sg-parallax", "0px");
        window.addEventListener(
          "scroll",
          () => {
            if (!ticking) {
              ticking = true;
              requestAnimationFrame(updateParallax);
            }
          },
          { passive: true }
        );
        updateParallax();
      }

      // Staggered section reveal observer (for data-stagger containers)
      const staggerObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const container = entry.target;
              const children = container.querySelectorAll(
                '[data-stagger] > *, [data-stagger] > div, [data-stagger] > li, [data-stagger] > a'
              );
              children.forEach((child, i) => {
                const el = child as HTMLElement;
                el.classList.add("sg-reveal-item");
                el.style.transitionDelay = `${0.07 * i}s`;
                // Trigger after a frame so CSS transition applies
                requestAnimationFrame(() => {
                  el.setAttribute("data-revealed", "true");
                });
              });
              staggerObserver.unobserve(container);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
      );

      document.querySelectorAll("[data-stagger]").forEach((el) => {
        staggerObserver.observe(el);
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      counterObserver?.disconnect();
    };
  }, [pathname]);

  return null;
}
