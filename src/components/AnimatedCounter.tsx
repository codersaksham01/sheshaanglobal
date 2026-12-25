import { useEffect, useRef, type CSSProperties } from "react";

type AnimatedCounterProps = {
  /** Final value to count to */
  value: number;
  /** Display text after counting (overrides value if set) */
  children?: string;
  /** Decimal places */
  decimals?: number;
  /** Duration in ms */
  duration?: number;
  /** Additional CSS class */
  className?: string;
  /** Inline style */
  style?: CSSProperties;
  /** Element tag */
  as?: "span" | "div" | "p";
};

export function AnimatedCounter({
  value,
  children,
  decimals = 0,
  duration = 1800,
  className,
  style,
  as: Tag = "span",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated.current) return;
    hasAnimated.current = true;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      el.textContent = children ?? String(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          observer.disconnect();
          const target = value;
          const start = performance.now();
          const ease = (t: number) => 1 - Math.pow(1 - t, 3);

          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const current = target * ease(progress);
            el.textContent =
              children ??
              current.toLocaleString("en-US", {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
              });
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              el.textContent =
                children ??
                target.toLocaleString("en-US", {
                  minimumFractionDigits: decimals,
                  maximumFractionDigits: decimals,
                });
            }
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, children, decimals, duration]);

  return (
    <Tag
      ref={ref as any}
      className={className}
      style={style}
      data-count={value}
    >
      {children ?? value}
    </Tag>
  );
}
