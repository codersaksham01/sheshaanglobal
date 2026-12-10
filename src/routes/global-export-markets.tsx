import { createFileRoute, redirect } from "@tanstack/react-router";
import { buildPageHead } from "@/lib/seo";

const TITLE = "Global Export Markets | Sheshaan Global";
const DESC =
  "Destination corridor guides and import requirements for agricultural commodity exports from India — redirecting to the consolidated markets hub.";

const HEAD = buildPageHead({
  title: TITLE,
  description: DESC,
  path: "/global-export-markets",
  noindex: true,
});

export const Route = createFileRoute("/global-export-markets")({
  head: () => ({
    meta: HEAD.meta,
    links: HEAD.links,
  }),
  beforeLoad: () => {
    throw redirect({ to: "/markets", statusCode: 301 });
  },
  component: () => null,
});
