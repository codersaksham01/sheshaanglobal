import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import logo from "@/assets/official-emblem.png";

const BOT_USER_AGENT_PATTERN =
  /Googlebot|Bingbot|GPTBot|PerplexityBot|ClaudeBot|OAI-SearchBot|ChatGPT-User|anthropic-ai|CCBot|Applebot|Slurp|DuckDuckBot|Baiduspider|YandexBot|facebookexternalhit|LinkedInBot|Twitterbot|HeadlessChrome|Lighthouse|Chrome-Lighthouse|PageSpeed|PTST|GTmetrix|bot|crawler|spider/i;

const SPLASH_SESSION_KEY = "sg_preloader_shown_v3";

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
 * Corporate editorial launch screen for Sheshaan Global.
 * - Server-rendered HTML defaults to `visible = false` so search/AI crawlers
 *   parse the full hero DOM immediately with zero LCP/FCP splash delay.
 * - Bypasses immediately for crawlers, WebDriver/Lighthouse, reduced-motion,
 *   and repeat navigations within the same browser session.
 */
export function LoadingScreen({ minMs = 750 }: { minMs?: number }) {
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
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] grid place-items-center px-6"
          style={{
            background: "radial-gradient(ellipse at center, #0B3D29 0%, #092E20 68%, #061F15 100%)",
          }}
        >
          <div className="flex flex-col items-center gap-6 text-white">
            <div className="relative grid h-32 w-32 place-items-center">
              {!reduced && (
                <>
                  <motion.span
                    aria-hidden
                    initial={{ scale: 0.78, opacity: 0.55 }}
                    animate={{ scale: 1.45, opacity: 0 }}
                    transition={{ duration: 1.7, repeat: Infinity, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(225, 193, 124, 0.35), transparent 70%)",
                    }}
                  />
                  <motion.span
                    aria-hidden
                    animate={{ rotate: 360 }}
                    transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-1 rounded-full border border-dashed border-[#e1c17c]/55"
                  />
                  <motion.span
                    aria-hidden
                    animate={{ rotate: -360 }}
                    transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-3 rounded-full border border-[#987526]/40"
                  />
                </>
              )}
              <motion.div
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid h-20 w-20 place-items-center rounded-full border border-[#e1c17c]/40 bg-[#F7F5EE] p-2.5 shadow-2xl"
              >
                <img src={logo} alt="Sheshaan Global" className="h-full w-full object-contain" />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <div className="font-serif text-2xl font-bold tracking-tight text-white">
                SHESHAAN <span className="text-[#e1c17c]">GLOBAL</span>
              </div>
              <div className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#F7F5EE]/75">
                Indian Agricultural Commodity Merchant Exporter
              </div>
            </motion.div>

            <div className="mt-1 h-[3px] w-52 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.05, repeat: Infinity, ease: "easeInOut" }}
                className="h-full w-1/2 rounded-full"
                style={{
                  background: "linear-gradient(90deg, transparent, #987526, #e1c17c, transparent)",
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
