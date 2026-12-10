import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";

const BOT_USER_AGENT_PATTERN =
  /Googlebot|Bingbot|GPTBot|PerplexityBot|ClaudeBot|OAI-SearchBot|ChatGPT-User|anthropic-ai|CCBot|Applebot|Slurp|DuckDuckBot|Baiduspider|YandexBot|facebookexternalhit|LinkedInBot|Twitterbot|HeadlessChrome|Lighthouse|Chrome-Lighthouse|PageSpeed|PTST|GTmetrix|bot|crawler|spider/i;

export const SPLASH_SESSION_KEY = "sg_preloader_shown_v3";

export function isAutomatedCrawlerOrRepeatSession(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return true;
  }
  const ua = navigator.userAgent || "";
  if (BOT_USER_AGENT_PATTERN.test(ua) || navigator.webdriver) {
    return true;
  }
  try {
    if (window.sessionStorage.getItem(SPLASH_SESSION_KEY) === "1") {
      return true;
    }
  } catch {
    return true;
  }
  return false;
}

/**
 * Quiet launch screen for Sheshaan Global — flat deep-ground field, one serif
 * wordmark, nothing looping.
 * - Server-rendered HTML defaults to `visible = false` so search/AI crawlers
 *   parse the full hero DOM immediately with zero splash delay.
 * - Bypasses immediately for crawlers, WebDriver/Lighthouse, reduced-motion,
 *   and repeat navigations within the same browser session.
 */
export function LoadingScreen({ minMs = 0 }: { minMs?: number }) {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || isAutomatedCrawlerOrRepeatSession()) {
      setVisible(false);
      return;
    }

    try {
      window.sessionStorage.setItem(SPLASH_SESSION_KEY, "1");
    } catch {
      // ignore storage quota errors
    }

    setVisible(true);
    const start = performance.now();
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    const finish = () => {
      const wait = Math.max(0, minMs - (performance.now() - start));
      hideTimer = setTimeout(() => setVisible(false), wait);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    const failsafe = setTimeout(() => setVisible(false), Math.max(minMs, 1800));
    return () => {
      window.removeEventListener("load", finish);
      if (hideTimer) clearTimeout(hideTimer);
      clearTimeout(failsafe);
    };
  }, [minMs, reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading Sheshaan Global"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed inset-0 z-[120] grid place-items-center px-6"
          style={{ background: "#0C241B" }}
        >
          <div className="flex flex-col items-center gap-4">
            <img
              src={logo}
              alt="Sheshaan Global"
              className="h-16 w-16 object-contain"
              style={{ filter: "brightness(0) invert(1) opacity(.92)" }}
            />
            <div className="text-center" style={{ fontFamily: "var(--sg-serif, Georgia, serif)" }}>
              <div className="text-xl font-bold tracking-[0.08em]" style={{ color: "#F8F6EF" }}>
                SHESHAAN <span style={{ color: "#D5A45C" }}>GLOBAL</span>
              </div>
              <div
                className="mt-2 text-[10px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: "rgba(248,246,239,.65)" }}
              >
                Indian Agricultural Commodity Merchant Exporter
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
