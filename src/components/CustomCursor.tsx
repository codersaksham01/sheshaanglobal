"use client";

import { useEffect, useRef, useState, useCallback } from "react";

type CustomCursorProps = {
  /** Whether the cursor effect is active (desktop only by default) */
  enabled?: boolean;
  /** Dot size in px */
  dotSize?: number;
  /** Trail length */
  trailLength?: number;
};

export function CustomCursor({
  enabled = true,
  dotSize = 8,
  trailLength = 8,
}: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement>(null);
  const trailsRef = useRef<HTMLDivElement[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const isEnabledRef = useRef(enabled);

  useEffect(() => {
    isEnabledRef.current = enabled;
  }, [enabled]);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;

    const isTouchDevice =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    // Hide default cursor on interactive elements
    const interactive = document.querySelectorAll(
      "a, button, [role='button'], input, textarea, select, summary"
    );
    interactive.forEach((el) => {
      el.style.cursor = "none";
    });

    const pos = { x: -100, y: -100 };
    const trailPositions = Array.from({ length: trailLength }, () => ({
      x: -100,
      y: -100,
    }));

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    const onEnter = () => setIsVisible(true);
    const onLeave = () => setIsVisible(false);

    const onHoverStart = () => setIsHovering(true);
    const onHoverEnd = () => setIsHovering(false);

    const interactiveEls = document.querySelectorAll(
      "a, button, [role='button'], input, textarea, select, summary"
    );
    interactiveEls.forEach((el) => {
      el.addEventListener("mouseenter", onHoverStart);
      el.addEventListener("mouseleave", onHoverEnd);
    });

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseleave", onLeave);

    let rafId = 0;
    const lerp = (a: number, b: number, n: number) => a + (b - a) * n;

    const tick = () => {
      const dot = dotRef.current;
      if (dot) {
        dot.style.transform = `translate(${pos.x - dotSize / 2}px, ${
          pos.y - dotSize / 2
        }px)`;
      }

      let prevX = pos.x;
      let prevY = pos.y;
      trailPositions.forEach((tp, i) => {
        tp.x = lerp(tp.x, prevX, 0.28);
        tp.y = lerp(tp.y, prevY, 0.28);
        prevX = tp.x;
        prevY = tp.y;

        const trail = trailsRef.current[i];
        if (trail) {
          const size = dotSize * (1 - (i + 1) / trailLength) * 0.7;
          const alpha = 0.35 * (1 - (i + 1) / trailLength);
          trail.style.transform = `translate(${tp.x - size / 2}px, ${
            tp.y - size / 2
          }px)`;
          trail.style.width = `${size}px`;
          trail.style.height = `${size}px`;
          trail.style.opacity = String(alpha);
        }
      });

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseleave", onLeave);
      interactiveEls.forEach((el) => {
        el.removeEventListener("mouseenter", onHoverStart);
        el.removeEventListener("mouseleave", onHoverEnd);
      });
    };
  }, [enabled, dotSize, trailLength]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: isHovering ? dotSize * 1.8 : dotSize,
          height: isHovering ? dotSize * 1.8 : dotSize,
          borderRadius: "50%",
          background: isHovering
            ? "rgba(152, 117, 38, 0.9)"
            : "rgba(11, 61, 41, 0.85)",
          pointerEvents: "none",
          zIndex: 99999,
          transition: "width 0.2s, height 0.2s, background 0.2s",
          mixBlendMode: "difference",
        }}
      />
      {Array.from({ length: trailLength }).map((_, i) => (
        <div
          key={i}
          aria-hidden="true"
          ref={(el) => {
            if (el) trailsRef.current[i] = el;
          }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            borderRadius: "50%",
            background: "rgba(152, 117, 38, 0.3)",
            pointerEvents: "none",
            zIndex: 99998,
          }}
        />
      ))}
      <style>{`
        * { cursor: none !important; }
      `}</style>
    </>
  );
}
