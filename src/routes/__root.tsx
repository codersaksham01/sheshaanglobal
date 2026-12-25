"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { SiteFooter } from "../components/SiteFooter";
import { FloatingWhatsApp } from "../components/FloatingWhatsApp";
import { LoadingScreen } from "../components/LoadingScreen";
import { ScrollProgress } from "../components/ScrollProgress";
import { MotionController } from "../components/MotionController";
import { CustomCursor } from "../components/CustomCursor";
import { LenisScrollProvider } from "../components/LenisScrollProvider";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteNavbar } from "../components/SiteNavbar";
import { Toaster } from "../components/ui/sonner";
import { DEFAULT_KEYWORDS, DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "../lib/seo";
import { ORGANIZATION_JSONLD } from "../lib/site";

function NotFoundComponent() {
  return (
    <main className="sg-container sg-section sg-home">
      <p className="sg-eyebrow">404 · Page unavailable</p>
      <h1>We couldn’t find that page.</h1>
      <p className="sg-lead">Explore the product catalogue or contact our export team for help.</p>
      <div className="sg-actions">
        <Link to="/products" className="sg-button">
          Browse Products
        </Link>
        <Link to="/" className="sg-button sg-button-outline">
          Return Home
        </Link>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sheshaan Global | Indian Agricultural Produce Exporter" },
      {
        name: "description",
        content:
          "Indian merchant exporter supplying rice, pulses, spices and fresh produce in bulk to international buyers.",
      },
      { name: "keywords", content: DEFAULT_KEYWORDS },
      { name: "author", content: SITE_NAME },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL + "/" },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { property: "og:image:alt", content: "Sheshaan Global agricultural export company logo" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
      { name: "theme-color", content: "#173B28" },
      { name: "format-detection", content: "telephone=yes" },
      { name: "msvalidate.01", content: "220260664B862A3A28DB3917C5DCE05C" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap",
      },
      { rel: "icon", href: "/official-emblem.png", type: "image/png" },
      { rel: "icon", href: "/favicon-192.png", type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(ORGANIZATION_JSONLD),
      },
      // Google tag (GA4) — site-wide analytics. G-XXXX IDs are GA4 measurement
      // IDs and must load via gtag/js (gtm.js is only for GTM containers).
      {
        async: true,
        src: "https://www.googletagmanager.com/gtag/js?id=G-FH3WGWNQYF",
      },
      {
        children: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-FH3WGWNQYF', { page_path: window.location.pathname + window.location.search });
        `,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="msvalidate.01" content="220260664B862A3A28DB3917C5DCE05C" />
        {/* Anti-Duplicate Staging Defense: Strictly block lovable.app staging domain from search engine indexing */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var host = window.location.hostname;
                  if (host.indexOf('lovable.app') !== -1 || host.indexOf('lovableproject.com') !== -1) {
                    var m = document.createElement('meta');
                    m.name = 'robots';
                    m.content = 'noindex, nofollow, noarchive, nosnippet';
                    document.head.appendChild(m);
                    // Redirect non-preview live traffic to official production domain
                    if (window.location.search.indexOf('preview=true') === -1 && window.location.search.indexOf('lovable_preview=true') === -1 && window.location.pathname !== '/lovable') {
                      window.location.replace('https://www.sheshaanglobal.com' + window.location.pathname + window.location.search + window.location.hash);
                    }
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const reducedMotion = useReducedMotion();
  const [hasMounted, setHasMounted] = useState(false);
  const [pageKey, setPageKey] = useState(0);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  // Animate page transitions on route change
  useEffect(() => {
    setPageKey((k) => k + 1);
  }, [pathname]);

  // Ensure client-side DOM keeps noindex on lovable staging
  useEffect(() => {
    if (typeof window !== "undefined") {
      const host = window.location.hostname;
      if (host.includes("lovable.app") || host.includes("lovableproject.com")) {
        let meta = document.querySelector('meta[name="robots"]');
        if (!meta) {
          meta = document.createElement("meta");
          meta.setAttribute("name", "robots");
          document.head.appendChild(meta);
        }
        meta.setAttribute("content", "noindex, nofollow, noarchive, nosnippet");
      }
    }
  }, []);

  // SPA navigation → send a GA4 pageview on every client-side route change.
  const lastPathnameRef = useRef(typeof window !== "undefined" ? window.location.pathname : "");
  useEffect(() => {
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    const full = `${pathname}${window.location.search}`;
    if (lastPathnameRef.current !== pathname) {
      lastPathnameRef.current = pathname;
      const host = window.location.hostname;
      if (!host.includes("lovable.app") && !host.includes("lovableproject.com")) {
        w.gtag?.("event", "page_view", {
          page_path: full,
          page_title: document.title,
        });
      }
    }
  }, [pathname]);

  const pageTransition = !reducedMotion;

  return (
    <QueryClientProvider client={queryClient}>
      <LenisScrollProvider>
        <LoadingScreen />
        <ScrollProgress />
        <MotionController />
        <CustomCursor enabled={!reducedMotion} />
        <SiteNavbar />
        <div className="sg-route" id="main-content" tabIndex={-1}>
          {pageTransition ? (
            <motion.div
              key={pageKey}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Outlet />
            </motion.div>
          ) : (
            <Outlet />
          )}
        </div>
        <SiteFooter />
        <FloatingWhatsApp />
      </LenisScrollProvider>
      <Toaster position="top-right" richColors />
    </QueryClientProvider>
  );
}
