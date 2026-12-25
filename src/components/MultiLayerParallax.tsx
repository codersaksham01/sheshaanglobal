import { useEffect, useRef } from "react";

/**
 * Multi-layer parallax controller — adds a data-parallax attribute
 * to marked sections. Reads scroll position via rAF and adjusts
 * a CSS custom property so each section can translate its background
 * at a different rate.
 */
export function MultiLayerParallax() {
  const sectionsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const sections = sectionsRef.current;
    if (!sections.length) return;

    let ticking = false;
    const speeds = sections.map(
      (el) => Number(el.dataset.parallaxSpeed ?? "0.08")
    );

    const tick = () => {
      const scrollY = window.scrollY;
      sections.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        const offset = scrollY - el.offsetTop;
        const speed = speeds[i];
        el.style.setProperty(
          "--sg-parallax",
          `${offset * speed * -0.12}px`
        );
      });
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    tick();

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const addSection = (el: HTMLElement | null) => {
    if (el) sectionsRef.current.push(el);
  };

  return null;
}

/** Wraps a section element with parallax data attribute */
export function ParallaxSection({
  speed = 0.08,
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLElement> & { speed?: number }) {
  return (
    <section
      {...props}
      ref={(el) => {
        if (el) {
          el.dataset.parallaxSpeed = String(speed);
        }
      }}
      className={className}
    >
      {children}
    </section>
  );
}
