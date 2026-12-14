import { motion, useScroll, useSpring, useReducedMotion, AnimatePresence } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

/** Thin corporate gold-and-forest reading-progress + route-loading bar pinned at viewport top. */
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
        className="fixed inset-x-0 top-0 z-[70] h-[2.5px] bg-gradient-to-r from-[#0B3D29] via-[#987526] to-[#e1c17c] pointer-events-none"
      />
      <AnimatePresence>
        {isNavigating && (
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scaleX: 0.15 }}
            animate={{ opacity: 1, scaleX: 0.85 }}
            exit={{ opacity: 0, scaleX: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "0% 50%" }}
            className="fixed inset-x-0 top-0 z-[75] h-[3px] bg-gradient-to-r from-[#987526] via-[#e1c17c] to-[#0B3D29] pointer-events-none"
          />
        )}
      </AnimatePresence>
    </>
  );
}
