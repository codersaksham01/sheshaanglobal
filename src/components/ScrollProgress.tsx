import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

/** Minimal house-palette reading-progress + route-loading bar pinned at viewport top. */
export function ScrollProgress() {
  const [mounted, setMounted] = useState(false);
  const reduced = useReducedMotion();
  const isNavigating = useRouterState({ select: (s) => s.isLoading });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || reduced) return null;

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="fixed inset-x-0 top-0 z-[70] h-[2px] bg-[#0C241B] pointer-events-none"
      />
      {isNavigating && (
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="fixed inset-x-0 top-0 z-[75] h-[2px] bg-[#A96A24] pointer-events-none"
        />
      )}
    </>
  );
}
