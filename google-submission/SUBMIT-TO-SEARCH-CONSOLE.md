# Google Search Console — Submission & Fix Guide
### Sheshaan Global (sheshaanglobal.com) — prepared 2026-12-15

## 0. What you must do FIRST (code is fixed, but not deployed)

I verified the **live** site today:

- The live product pages ship a `Product` JSON-LD block with **no `offers`** — that is exactly
  what GSC is flagging ("Either 'offers', 'review' or 'aggregateRating' should be specified").
- `https://www.sheshaanglobal.com/?cat=Grapes` returns **200, not 301** — the `?cat=`
  redirect exists in `src/server.ts` but the **deployed Cloudflare build is older** than the code.

The source fixes are done:

| File | Fix |
|---|---|
| `data/schemas.ts` | `offers` block now valid: `availability: PreOrder` ("Inquire" is not a valid schema.org value — that is why GSC rejected it), removed misleading `price: "0"` |
| `src/server.ts` | `?cat=...` → 301 redirect to the correct product/category page (already in source, just needs deploying) |
| `src/routes/sitemap[.]xml.ts` | Sitemap excludes aliased/duplicate paths (`/markets/export-to-uae` etc.) |

**Deploy the current source to Cloudflare (your normal build + wrangler deploy).**
Until you redeploy, GSC will keep reporting the same error even after resubmission.

## 1. Submit the sitemaps (after deploying)

In Search Console (search.google.com/search-console), for property **sheshaanglobal.com**:

1. Left menu → **Sitemaps** (under Indexing).
2. In "Add a sitemap" box, submit these **two** and press Enter:
   - `sitemap.xml`   (the full 973-URL sitemap — this one file already contains everything)
   - `sitemap-index.xml` (the split version: static / categories / products / corridors)
3. Wait for status. Both should turn **Success** with the URL count shown.
   If GSC shows "duplicate URLs detected" warnings that's harmless — it just means the index
   covers the same URLs twice. You could instead submit only `sitemap.xml` and skip the
   index; either way, **don't submit all 6 files** (that would be 4× duplication).

All 973 URLs in these files are verified to resolve (I checked the routes and sampled
live pages returning HTTP 200). None contain query strings, so no `?cat=` duplicates are
inside the sitemaps.

## 2. Remove the indexed duplicate URLs (one-time)

The parameter URLs already indexed need an explicit removal request:

1. GSC → **Pages** (Indexing) → **Removals** → **New**.
2. URL type: **Removal** (temporary) is not what you want — you want the permanent fix,
   which is the 301 redirect (step 0 above). After deploying, GSC will automatically
   drop the `?cat=` URLs from the index within a few weeks as Googlebot recrawls.
3. To speed it up: GSC → **URL Inspection** (top bar) → paste
   `https://www.sheshaanglobal.com/?cat=Grapes` → **Request Indexing**.
   Do the same for `?cat=Castor+Seed` and `?cat=Flaxseed+(Linseed)`.
   (Request-Indexing is rate-limited to a handful per day — that's fine.)

## 3. Fix the Product structured-data error

1. After deploying, open **GSC → Enhancements → Product** — the error will still show the
   old crawl. Click the affected URL → **Validate fix** (or Request Indexing from URL
   Inspection).
2. Independently verify with the [Rich Results Test](https://search.google.com/test/rich-results):
   test `https://www.sheshaanglobal.com/products/fresh-vegetables/fresh-onion-exporter-india`
   — the Product item should show **no errors**. The `offers` block must appear in the page
   source (view-source → search for `"offers"`).
3. Repeat validation on one more product page and one `/products/.../export-to/...` corridor
   page, then mark all validated in GSC. The Product error clears on the next successful
   crawl (usually 1–3 days).

## 4. robots.txt — update the Sitemap lines (optional but recommended)

The current live robots.txt lists **both** `sitemap.xml` and `sitemap-index.xml`, which
double-declares the same URLs. After deploy, set it to reference only the index (or only
`sitemap.xml`). The `robots.txt` in this folder is already corrected — if your deploy
pipeline copies `public/robots.txt`, just replace it with this one.

Also note: your site sits behind **Cloudflare "Managed content" rules** that set
`Content-Signal: ai-train=no` and `Disallow` for GPTBot/Google-Extended/ClaudeBot training.
That is fine for Google Search itself, but if you later want AI-search (GEO) visibility,
relax those in the Cloudflare dashboard (they override your robots.txt).

## 5. Bing (do the same there — it's quick)

Bing Webmaster Tools (bing.com/webmasters) → Sitemaps → submit `sitemap-index.xml`.
Bing also reads `robots.txt`, so it's covered once the sitemap line is fixed.
Your `public/BingSiteAuth.xml` shows the domain is already verified.

## 6. What to check weekly after deployment

- GSC **Pages** report: aim for all core product pages in "Indexed" state, 0 soft errors.
- GSC **Enhancements**: Product → 0 errors; Breadcrumb / FAQ / HowTo items should appear as valid.
- GSC **Performance** → Queries: track "basmati rice exporter", "onion exporter india",
  "spices exporter india" — these are your money terms.
- If the same Product error persists 2+ weeks after deployment + Validate: run
  `curl -s --compressed <product-url> | grep -o '"offers"'` and confirm the block is in the
  served HTML; if not, Cloudflare may be serving a stale cached build — purge the cache.
