import { useEffect, useRef } from "react";

type LenisScrollProps = {
  children: React.ReactNode;
  mobileDisabled?: boolean;
};

let lenisInstance: { destroy: () => void } | null = null;

export function LenisScrollProvider({
  children,
  mobileDisabled = true,
}: LenisScrollProps) {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    if (typeof window === "undefined") return;

    const isMobile =
      /Android|iPhone|iPod|webOS/i.test(navigator.userAgent);
    if (mobileDisabled && isMobile) return;

    import("@studio-freight/lenis").then(({ default: Lenis }) => {
      const lenis = new Lenis({
        duration: 1.4,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        smoothTouch: false,
        touchMultiplier: 2,
      });

      lenisInstance = lenis;

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      return () => {
        lenis.destroy();
        lenisInstance = null;
      };
    });

    return () => {
      if (lenisInstance) {
        lenisInstance.destroy();
        lenisInstance = null;
      }
    };
  }, [mobileDisabled]);

  return <>{children}</>;
}

export function lenisScrollTo(target: string | number, offset = 0) {
  if (!lenisInstance) return;
  lenisInstance.scrollTo(target, { offset, duration: 1.5 });
}
