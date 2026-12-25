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
 * Corporate editorial launch screen for Sheshaan Global — premium B2B trading house style.
 */
export function LoadingScreen({ minMs = 750 }: { minMs?: number }) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Initializing");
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

    const statusMessages = [
      "Initializing",
      "Loading commodities",
      "Preparing trade lanes",
      "Almost ready",
    ];

    // Simulate loading progress
    const progressInterval = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(95, p + Math.random() * 15 + 5);
        const msgIndex = Math.min(
          statusMessages.length - 1,
          Math.floor((next / 100) * statusMessages.length)
        );
        setStatusText(statusMessages[msgIndex]);
        if (next >= 95) {
          clearInterval(progressInterval);
          setStatusText("Ready");
        }
        return next;
      });
    }, 200);

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    const failsafe = setTimeout(() => {
      setVisible(false);
      clearInterval(progressInterval);
      setProgress(100);
    }, Math.max(minMs, 2500));

    return () => {
      window.removeEventListener("load", finish);
      if (hideTimer) clearTimeout(hideTimer);
      clearTimeout(failsafe);
      clearInterval(progressInterval);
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
            background: "#0b3d29",
          }}
        >
          <div className="flex flex-col items-center gap-5 text-white">
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="grid h-20 w-20 place-items-center rounded-2xl border border-[#e1c17c]/30 bg-[#f7f5ee] p-3 shadow-lg shadow-black/10"
            >
              <img src={logo} alt="Sheshaan Global" className="h-full w-full object-contain" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="text-center w-48"
            >
              <div className="font-serif text-lg font-medium tracking-tight text-white">
                Sheshaan Global
              </div>
              <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-[#e1c17c]"
                  style={{ width: `${progress}%`, transition: "width 0.3s ease" }}
                />
              </div>
              <div className="mt-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#e1c17c]/80">
                {statusText}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
