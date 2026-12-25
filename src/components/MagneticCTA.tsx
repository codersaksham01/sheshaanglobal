"use client";

import { useEffect, useRef, useState, useCallback } from "react";

type MagneticCTAProps = {
  children: React.ReactNode;
  strength?: number;
  className?: string;
  asChild?: boolean;
  onClick?: () => void;
  href?: string;
};

export function MagneticCTA({
  children,
  strength = 0.35,
  className = "",
  onClick,
  href,
}: MagneticCTAProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const handleMouse = useCallback(
    (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    },
    [strength]
  );

  const handleLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform = "translate(0, 0)";
    setIsHovering(false);
  }, []);

  const handleEnter = useCallback(() => {
    const el = ref.current;
    if (el) {
      el.style.transition = "none";
      setIsHovering(true);
    }
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.addEventListener("mousemove", handleMouse);
    el.addEventListener("mouseenter", handleEnter);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMouse);
      el.removeEventListener("mouseenter", handleEnter);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [handleMouse, handleEnter, handleLeave]);

  const content = (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "9px",
        transition: "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {typeof children === "string" ? (
        <span>{children}</span>
      ) : (
        children
      )}
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        className={className}
        onClick={onClick}
        style={{
          display: "inline-flex",
          textDecoration: "none",
        }}
      >
        <div
          ref={ref}
          style={{
            display: "inline-flex",
            alignItems: "center",
            transition: "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {content}
        </div>
      </a>
    );
  }

  return (
    <div
      ref={ref}
      className={className}
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        transition: "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
        cursor: "pointer",
      }}
    >
      {content}
    </div>
  );
}
