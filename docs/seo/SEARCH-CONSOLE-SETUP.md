# Search Console Setup Guide — Sheshaan Global

**Setup Date:** 2026-12-09  
**Domain:** https://www.sheshaanglobal.com  
**Prerequisites:** Site deployed to production at sheshaanglobal.com

---

## Table of Contents

1. [Google Search Console Setup](#1-google-search-console-setup)
2. [Bing Webmaster Tools Setup](#2-bing-webmaster-tools-setup)
3. [Sitemap Submission](#3-sitemap-submission)
4. [URL Inspection Tool Usage](#4-url-inspection-tool-usage)
5. [Coverage Report Monitoring](#5-coverage-report-monitoring)
6. [Core Web Vitals Reporting](#6-core-web-vitals-reporting)
7. [Mobile Usability Testing](#7-mobile-usability-testing)
8. [Security Issues Monitoring](#8-security-issues-monitoring)
9. [Performance Report Setup](#9-performance-report-setup)
10. [IndexNow Integration](#10-indexnow-integration)
11. [Alert Configuration](#11-alert-configuration)
12. [Ongoing Monitoring Schedule](#12-ongoing-monitoring-schedule)

---

## 1. Google Search Console Setup

### 1.1 Property Verification

**Step 1: Create Search Console Account**
1. Go to https://search.google.com/search-console
2. Sign in with a Google account (use a shared/company account, not personal)
3. Click "Add Property"

**Step 2: Add URL Prefix Property**
1. Select "URL prefix" verification method
2. Enter: `https://www.sheshaanglobal.com`
3. Click "Continue"

**Step 3: Verify Ownership**

**Recommended: DNS TXT Record (most reliable)**
1. In Search Console, select "DNS TXT record" verification method
2. Copy the TXT record value provided by Google
3. Log in to domain registrar / Cloudflare dashboard
4. Add a TXT record:
   - Name: `@` or `sheshaanglobal.com`
   - Value: (Google-provided TXT string)
   - TTL: 3600 (1 hour)
5. Return to Search Console and click "Verify"
6. Wait 5-10 minutes for DNS propagation

**Alternative: HTML File Upload**
1. Download the Google-provided HTML verification file
2. Upload to `public/` directory in the project
3. Commit and deploy
4. Click "Verify" in Search Console

**Alternative: HTML Meta Tag**
1. Copy the meta tag from Search Console
2. Add to the `<head>` of the homepage (`src/routes/index.tsx`)
3. Deploy
4. Click "Verify"

**Step 4: Add www Variant (if needed)**
- If `https://sheshaanglobal.com` (non-www) is accessible, add it as a separate property
- Set the www version as the preferred variant
- Alternatively, redirect non-www to www and only verify the www version

### 1.2 Initial Configuration

After verification:

| Setting | Value | Location |
|---|---|---|
| **Preferred domain** | `https://www.sheshaanglobal.com` | Settings → Site Settings |
| **Crawl rate** | Let Google optimize (don't restrict) | Settings → Crawl Settings |
| **Crawl stats** | Monitor for anomalies | Settings → Crawl Stats |
| **URL Parameters** | Not typically needed for static sites | Settings → URL Parameters |

### 1.3 Property Settings Checklist

- [ ] Preferred domain set to `https://www.sheshaanglobal.com`
- [ ] Geographic targeting set to India (Settings → International Targeting)
- [ ] hreflang validation monitored (Settings → International Targeting)
- [ ] Change of address (if applicable) — not needed for new site
- [ ] User permissions set (add team members with appropriate roles)

---

## 2. Bing Webmaster Tools Setup

### 2.1 Verification

**Step 1: Create Account**
1. Go to https://www.bing.com/webmasters
2. Sign in with Microsoft account
3. Click "Import" → "Import from Google Search Console" (easiest if GSC is already set up)
4. OR click "Sites" → "Add a site" and enter `https://www.sheshaanglobal.com`

**Step 2: Verify Ownership**

**Method A: Import from GSC (Recommended)**
- Requires GSC to be set up first
- Click "Import from Google Search Console"
- Authorize Bing to access GSC data
- Bing automatically verifies ownership

**Method B: BingSiteAuth.xml File**
- The file `public/BingSiteAuth.xml` is already in the repository
- Deploy it to the public directory
- In Bing Webmaster Tools, paste the auth file content
- Click "Verify"

**Method C: CNAME Record**
- Add CNAME record: `_dnsauth.sheshaanglobal.com` → `verify.bing.com`
- Click "Verify" in Bing Webmaster Tools

### 2.2 Initial Configuration

| Setting | Value |
|---|---|
| **Site URL** | `https://www.sheshaanglobal.com` |
| **Primary country** | India |
| **Crawl settings** | Default (allow Bingbot full access) |

### 2.3 Bing-Specific Features

- **IndexNow:** Submit URLs directly to Bing (see Section 10)
- **URL Submission:** Manual URL submission for important pages
- **Crawl Control:** Adjust crawl rate if needed
- **Markup Validator:** Test structured data

---

## 3. Sitemap Submission

### 3.1 Sitemap Structure

Sheshaan Global uses a sitemap index with child sitemaps:

| Sitemap | URL | Contents | Expected URL Count |
|---|---|---|---|
| **sitemap-index.xml** | `/sitemap-index.xml` | Index of all child sitemaps | 1 |
| **sitemap-static.xml** | `/sitemap-static.xml` | Static pages (about, contact, etc.) | ~15 |
| **sitemap-categories.xml** | `/sitemap-categories.xml` | 8 category pages | 8 |
| **sitemap-products.xml** | `/sitemap-products.xml` | 49 product pages | 49 |
| **sitemap-corridors.xml** | `/sitemap-corridors.xml` | Product-market corridor pages | ~784 |

### 3.2 Google Search Console — Sitemap Submission

1. In GSC, go to **Sitemaps** (left sidebar)
2. Paste the sitemap index URL: `https://www.sheshaanglobal.com/sitemap-index.xml`
3. Click "Submit"
4. Verify submission status:
   - Green checkmark: Success
   - "Couldn't fetch": Check robots.txt, sitemap accessibility
   - "Sitemap is empty": Regenerate sitemaps

**Also submit child sitemaps directly (optional but recommended):**
- `https://www.sheshaanglobal.com/sitemap-static.xml`
- `https://www.sheshaanglobal.com/sitemap-categories.xml`
- `https://www.sheshaanglobal.com/sitemap-products.xml`
- `https://www.sheshaanglobal.com/sitemap-corridors.xml`

### 3.3 Bing Webmaster Tools — Sitemap Submission

1. In Bing Webmaster Tools, go to **Sitemaps**
2. Enter: `https://www.sheshaanglobal.com/sitemap-index.xml`
3. Click "Submit"
4. Verify child sitemaps are discovered automatically from the index

### 3.4 Sitemap Monitoring

| Check | Frequency | Action if Issue Found |
|---|---|---|
| **Sitemap processed successfully** | Daily (first week), then weekly | Regenerate sitemaps if "Couldn't fetch" |
| **URLs indexed from sitemap** | Weekly | Check for indexing gaps |
| **Sitemap file size** | After each build | Split if exceeding 50MB / 50K URLs |
| **Broken URLs in sitemap** | Monthly | Remove 404/redirect URLs from sitemap |

### 3.5 Sitemap Checklist

- [ ] `sitemap-index.xml` is accessible and valid
- [ ] All child sitemaps listed in index
- [ ] All public, indexable pages are included
- [ ] No `noindex` pages are in sitemaps
- [ ] No redirect URLs in sitemaps (only final destination URLs)
- [ ] No duplicate URLs in sitemaps
- [ ] `lastmod` dates are accurate
- [ ] Sitemap submitted to GSC
- [ ] Sitemap submitted to Bing

---

## 4. URL Inspection Tool Usage

### 4.1 When to Use URL Inspection

- **After publishing a new page:** Verify Google has indexed it
- **After updating a page:** Verify Google sees the updated version
- **After fixing an error:** Verify the fix is recognized
- **When checking canonical:** Verify the canonical URL Google sees matches yours
- **When checking structured data:** Verify Google can parse the schema

### 4.2 URL Inspection Workflow

**For a new product page:**
1. Copy the URL: `https://www.sheshaanglobal.com/products/fresh-vegetables/fresh-onion-exporter-india`
2. Paste into GSC URL Inspection bar
3. Click "Enter"

**Check these indicators:**

| Indicator | What to Look For | Action if Wrong |
|---|---|---|
| **URL is on Google** | Green checkmark — URL is indexed | If not: Request indexing, check for crawl errors |
| **User-declared canonical** | Matches your `<link rel="canonical">` | If different: Fix canonical tag |
| **Google-selected canonical** | Matches your declared canonical | If different: Investigate duplicate/thin content |
| **Page fetch** | Shows the rendered HTML | If different: Check for cloaking or rendering issues |
| **Mobile usability** | No issues flagged | If issues: Fix mobile rendering problems |
| **Rich results** | No errors | If errors: Fix structured data |
| **Crawl date** | Recent (within last few days) | If stale: Check crawl budget, robots.txt |

### 4.3 Request Indexing

- Use "Request Indexing" sparingly — only for time-sensitive pages or after fixes
- Google typically crawls new pages within days if the site has good authority
- Bulk requests via sitemap submission are preferred over individual requests

---

## 5. Coverage Report Monitoring

### 5.1 Coverage Report Overview

**Location:** GSC → Indexing → Pages

**Key Metrics:**
- **Indexed:** Pages currently in Google's index
- **Not indexed:** Pages Google knows about but hasn't indexed
- **Crawled — currently not indexed:** Google crawled but chose not to index
- **Discovered — currently not indexed:** Google discovered but hasn't crawled yet
- **Error:** Pages with crawl/indexing errors

### 5.2 Coverage Monitoring Checklist

| Status | Meaning | Action |
|---|---|---|
| **Valid (Indexed)** | Page is in Google's index | No action needed |
| **Valid with warning** | Indexed but with issues | Fix warnings (e.g., "Indexed, though blocked by robots.txt") |
| **Error: Crawl anomaly** | Google couldn't crawl the page | Check server logs, robots.txt, site availability |
| **Error: Server error (5xx)** | Server returned error | Fix server-side issues |
| **Error: Redirect error** | Redirect chain/loop | Fix redirect configuration |
| **Error: Blocked by robots.txt** | robots.txt prevents crawling | Remove from robots.txt if should be indexed |
| **Error: Blocked by noindex** | Page has noindex directive | Remove noindex if should be indexed |
| **Error: Duplicate, Google chose different canonical** | Another page is canonical | Fix self-referencing canonical or remove duplicates |
| **Crawled — not indexed** | Crawled but not enough value to index | Improve content quality, add unique value |
| **Discovered — not indexed** | Known but not yet crawled | Check crawl budget, submit via sitemap |

### 5.3 Coverage Monitoring Frequency

- **Daily (first 2 weeks after launch):** Check for new errors
- **Weekly:** Review status changes (new errors, newly indexed pages)
- **Monthly:** Full coverage audit, identify systematic issues

### 5.4 Coverage Alert Setup

- Set up email alerts in GSC for: new coverage errors, significant drops in indexed pages
- Monitor via GSC mobile app for urgent issues

---

## 6. Core Web Vitals Reporting

### 6.1 Core Web Vitals in GSC

**Location:** GSC → Experience → Core Web Vitals

**What to Monitor:**

| Metric | Good Threshold | Sheshaan Target |
|---|---|---|
| **LCP** | <= 2,500ms | <= 2,500ms |
| **INP** | <= 200ms | <= 200ms |
| **CLS** | <= 0.1 | <= 0.1 |

### 6.2 Core Web Vitals Monitoring

1. **Field data (CrUX):** Based on real Chrome user experience
2. **Lab data:** Based on Lighthouse (shown when field data is insufficient)

**Monitoring actions:**
- [ ] Check Core Web Vitals report weekly for the first month
- [ ] Identify which specific URLs have "Poor" ratings
- [ ] Cross-reference with PageSpeed Insights for lab data
- [ ] Fix issues and request re-evaluation after changes
- [ ] Track improvement over time

### 6.3 PageSpeed Insights Integration

1. Test production URLs at https://pagespeed.web.dev
2. Record baseline LCP, INP, CLS scores
3. Test after each major optimization
4. Track improvement trend

### 6.4 Mobile vs. Desktop

- Monitor Core Web Vitals separately for mobile and desktop
- Mobile is more critical (Google uses mobile-first indexing)
- If mobile scores are poor, prioritize mobile optimizations

---

## 7. Mobile Usability Testing

### 7.1 Mobile Usability Report

**Location:** GSC → Experience → Mobile Usability

**Common Issues to Check:**

| Issue | Cause | Fix |
|---|---|---|
| **Text too small to read** | Font size < 16px | Increase font size |
| **Clickable elements too close** | Touch targets < 48px | Increase button/link size or spacing |
| **Viewport not set** | Missing `<meta name="viewport">` | Add viewport meta tag |
| **Width not set to device-width** | Fixed-width layouts | Use responsive CSS |
| **Horizontal scroll** | Overflow content | Fix overflow issues |
| **Content wider than screen** | Images/tables without max-width | Add `max-width: 100%` |

### 7.2 Mobile Usability Testing

- [ ] GSC Mobile Usability report: Zero errors
- [ ] Google Mobile-Friendly Test: Pass on all key pages
- [ ] Bing Mobile-Friendly Test: Pass on all key pages
- [ ] Manual testing on actual mobile devices (iOS Safari, Chrome Android)

---

## 8. Security Issues Monitoring

### 8.1 Security Issues Report

**Location:** GSC → Security & Manual Actions → Security Issues

**What to Monitor:**
- Malware warnings
- Hacked content notifications
- Unwanted software alerts
- Mixed content (HTTPS/HTTP) warnings

### 8.2 Security Checklist

| Check | Frequency | Method |
|---|---|---|
| **HTTPS on all pages** | After deployment | Manual check + GSC |
| **Mixed content** | After deployment | Browser console, GSC |
| **SSL certificate validity** | Monthly | SSL Labs test (https://www.ssllabs.com/ssltest/) |
| **HSTS header** | Once | curl -I https://www.sheshaanglobal.com |
| **No security warnings in GSC** | Weekly | GSC Security Issues report |
| **No manual penalties** | Weekly | GSC Manual Actions report |

### 8.3 SSL Configuration

- [ ] SSL certificate is valid and not expiring soon
- [ ] HTTPS is enforced (HTTP → HTTPS redirect)
- [ ] All resources load over HTTPS (no mixed content)
- [ ] HSTS header is set (if applicable)

---

## 9. Performance Report Setup

### 9.1 GSC Performance Report Configuration

**Location:** GSC → Search Results → Performance

**Key Metrics to Enable:**
- [ ] Total clicks
- [ ] Total impressions
- [ ] Average CTR (click-through rate)
- [ ] Average position

**Dimensions to Monitor:**
- [ ] Query (what users search for)
- [ ] Pages (which pages get impressions/clicks)
- [ ] Countries (geographic distribution)
- [ ] Devices (mobile, desktop, tablet)
- [ ] Search appearance (web, image, video)

### 9.2 Performance Report Monitoring

| Metric | Target | Action if Below Target |
|---|---|---|
| **Impressions (monthly)** | Growing trend | Check for indexing issues, improve content |
| **Clicks (monthly)** | Growing trend | Improve CTR with better titles/descriptions |
| **Average CTR** | > 3% for informational, > 5% for commercial | Improve titles and meta descriptions |
| **Average position (target keywords)** | Improving toward top 10 | Improve content quality, internal linking, backlinks |

### 9.3 Filter Configuration

Set up these filters for focused monitoring:

| Filter | Purpose |
|---|---|
| **Queries containing "india"** | Monitor Indian export keyword performance |
| **Pages: /products/*** | Monitor product page performance |
| **Countries: UAE, Saudi, Qatar, Bangladesh, UK** | Monitor target market performance |
| **Position: 4-20** | Identify quick-win optimization opportunities |

### 9.4 Comparison Periods

- Compare current month vs. previous month
- Compare current quarter vs. previous quarter
- Compare year-over-year (account for seasonality)

---

## 10. IndexNow Integration

### 10.1 IndexNow Overview

**IndexNow** is a Bing initiative for real-time URL submission. It allows you to notify search engines (currently Bing and Yandex) of new or updated content immediately.

### 10.2 IndexNow API Key Generation

1. In Bing Webmaster Tools, go to **Settings → API Access**
2. Generate an IndexNow API key
3. Store the key securely (do not expose in client-side code)

### 10.3 IndexNow Implementation

**Option A: Server-side submission on deploy**

Add to `scripts/prerender-static.mjs` or a deploy script:
```javascript
// After generating/updating sitemaps
const indexNowKey = process.env.INDEXNOW_KEY;
const urlsToSubmit = [
  'https://www.sheshaanglobal.com/',
  'https://www.sheshaanglobal.com/products/fresh-vegetables/fresh-onion-exporter-india',
  // ... new or updated URLs
];

await fetch(`https://www.bing.com/indexnow?url=${encodeURIComponent(url)}&key=${indexNowKey}`);
```

**Option B: Automated submission on content change**

Trigger IndexNow submission when:
- A new product page is added
- A product page is updated
- A new market page is created
- A blog article is published

### 10.4 IndexNow Benefits

- Faster indexing of new/updated content (Bing typically crawls within hours)
- Reduced reliance on sitemap-based discovery
- Better signal for content freshness

---

## 11. Alert Configuration

### 11.1 GSC Alerts

| Alert Type | Configuration | Recipients |
|---|---|---|
| **New coverage errors** | Enabled (default) | All users with GSC access |
| **Significant drop in indexed pages** | Enabled (default) | All users |
| **Manual actions** | Enabled (default) | All users (critical) |
| **Security issues** | Enabled (default) | All users (critical) |

**To configure:**
1. GSC → Settings → Messages → Notification preferences
2. Ensure email notifications are enabled
3. Set up forwarding to relevant team members

### 11.2 Bing Webmaster Tools Alerts

| Alert Type | Configuration |
|---|---|
| **Crawl errors** | Enable email notifications |
| **Indexing issues** | Enable email notifications |
| **Security issues** | Enable email notifications |

**To configure:**
1. Bing WMT → Settings → Notifications
2. Enable email alerts for critical issues

### 11.3 External Monitoring

**Recommended tools for proactive monitoring:**

| Tool | Purpose | Cost |
|---|---|---|
| **Google Search Console API** | Automated coverage/performance monitoring | Free |
| **Bing Webmaster Tools API** | Bing-specific monitoring | Free |
| **UptimeRobot** | Site uptime monitoring (HTTPS availability) | Free tier available |
| **SSL Labs API** | SSL certificate monitoring | Free |
| **Lighthouse CI** | Automated performance testing | Free (open source) |

---

## 12. Ongoing Monitoring Schedule

### 12.1 Daily (First 2 Weeks After Launch)

| Task | Tool | Time Required |
|---|---|---|
| Check GSC Coverage report for new errors | GSC | 5 min |
- Look for "Error" status changes
- Verify new pages are being indexed |
| Check GSC Performance for first impressions | GSC | 5 min |
- Monitor initial keyword rankings
- Check for unexpected drops |
| Verify sitemap processing | GSC → Sitemaps | 2 min |

### 12.2 Weekly

| Task | Tool | Time Required |
|---|---|---|
| Review coverage report status changes | GSC | 10 min |
- Focus on new errors, newly indexed pages
- Identify systematic issues |
| Monitor Core Web Vitals | GSC + PageSpeed Insights | 10 min |
- Check for new "Poor" URLs
- Track field data updates |
| Check for security issues | GSC | 2 min |
- No action needed if none |
| Review performance trends | GSC Performance | 10 min |
- Impressions, clicks, CTR trends
- Identify top queries and pages |
| Check Bing WMT | Bing Webmaster Tools | 5 min |
- Similar checks as GSC |

### 12.3 Monthly

| Task | Tool | Time Required |
|---|---|---|
| Full coverage audit | GSC | 30 min |
- Review all status categories
- Identify long-term "Crawled — not indexed" URLs
- Plan content improvements for thin pages |
| Backlink profile review | Ahrefs / SEMrush / GSC | 30 min
- New referring domains
- Lost backlinks
- Toxic link assessment |
| Structured data validation | Rich Results Test + verify-schemas | 20 min
- Re-run `npm run verify-schemas`
- Test key pages in Rich Results Test |
| Mobile usability check | GSC | 5 min |
- Verify no new mobile issues
- Test key pages manually |
| Speed analysis | PageSpeed Insights + WebPageTest | 30 min
- Run PageSpeed Insights on top landing pages
- Compare to previous month |
| Keyword ranking review | GSC + manual SERP checks | 30 min
- Check positions for top 20 target keywords
- Identify ranking improvements and drops |

### 12.4 Quarterly

| Task | Tool | Time Required |
|---|---|---|
| Comprehensive technical SEO audit | seo:audit script + manual | 2 hours
- Run `npm run seo:audit`
- Manual checks for:
  - Duplicate content
  - Thin content
  - Internal linking gaps
  - Orphan pages
  - Redirect chains |
| hreflang audit | GSC International Targeting | 30 min
- Check for hreflang errors
- Verify all locale pages are properly configured |
| Competitor ranking analysis | SEMrush / Ahrefs / manual | 2 hours
- Track competitor rankings for target keywords
- Identify new competitors in SERPs |
| Backlink gap analysis | Ahrefs / SEMrush | 2 hours
- Identify competitor backlinks Sheshaan doesn't have
- Plan outreach for high-value opportunities |
| Content freshness review | Manual | 1 hour
- Identify outdated content
- Plan content updates |
| Performance benchmark | Lighthouse + PageSpeed Insights | 1 hour
- Full Lighthouse audit
- Compare to targets |
| Review and update this guide | — | 1 hour |

---

## Appendix A: Verification Checklist

- [ ] Google Search Console property verified (https://www.sheshaanglobal.com)
- [ ] GSC preferred domain set
- [ ] GSC geographic targeting set to India
- [ ] Bing Webmaster Tools property verified
- [ ] sitemap-index.xml submitted to GSC
- [ ] sitemap-index.xml submitted to Bing
- [ ] Child sitemaps processed successfully in both tools
- [ ] URL Inspection tested on homepage
- [ ] URL Inspection tested on product page
- [ ] URL Inspection tested on market page
- [ ] Coverage report shows no errors
- [ ] Core Web Vitals report is accessible
- [ ] Mobile Usability report shows no errors
- [ ] Security Issues report shows no issues
- [ ] Performance report is configured with key metrics
- [ ] Email alerts are configured
- [ ] IndexNow API key generated (optional but recommended)

---

## Appendix B: Quick Reference

| Tool | URL | Purpose |
|---|---|---|
| Google Search Console | https://search.google.com/search-console | Google indexing, performance, Core Web Vitals |
| Bing Webmaster Tools | https://www.bing.com/webmasters | Bing indexing, performance |
| Rich Results Test | https://search.google.com/test/rich-results | Structured data validation |
| PageSpeed Insights | https://pagespeed.web.dev | Performance testing (field + lab) |
| WebPageTest | https://www.webpagetest.org | Global performance testing |
| SSL Labs | https://www.ssllabs.com/ssltest/ | SSL configuration audit |
| Mobile-Friendly Test | https://search.google.com/test/mobile-friendly | Mobile usability check |
| Schema Validator | https://validator.schema.org/ | JSON-LD validation |
| IndexNow | https://www.bing.com/indexnow | Real-time URL submission to Bing |

---

*Search Console setup guide for Sheshaan Global. Complete within the first week of production deployment.*
