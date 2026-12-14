# SEO Maintenance Guide — Sheshaan Global

**Guide Date:** 2026-12-09  
**Purpose:** Ongoing SEO maintenance protocols to keep Sheshaan Global's search visibility healthy and improving.

---

## Table of Contents

1. [Weekly Maintenance Tasks](#1-weekly-maintenance-tasks)
2. [Monthly Review Checklist](#2-monthly-review-checklist)
3. [Quarterly Audit Schedule](#3-quarterly-audit-schedule)
4. [Content Freshness Protocol](#4-content-freshness-protocol)
5. [Broken Link Monitoring](#5-broken-link-monitoring)
6. [Sitemap Regeneration Triggers](#6-sitemap-regeneration-triggers)
7. [Schema Validation Schedule](#7-schema-validation-schedule)
8. [Performance Monitoring](#8-performance-monitoring)
9. [Incident Response](#9-incident-response)
10. [Version Control Best Practices](#10-version-control-best-practices)
11. [Pre-Deployment Checklist](#11-pre-deployment-checklist)

---

## 1. Weekly Maintenance Tasks

### 1.1 Monday: Coverage Check

**Time:** 15 minutes  
**Tool:** Google Search Console → Indexing → Pages

| Task | Action | If Issue Found |
|---|---|---|
| Check for new errors | Look for red "Error" entries since last check | Investigate specific error type, fix, and request re-indexing |
| Verify new pages indexed | Check that recently published pages are in "Valid" | If not indexed after 1 week: request indexing, check for crawl blocks |
| Check for dropped pages | Compare indexed count to previous week | Investigate cause (accidental noindex, deleted, canonical change) |

### 1.2 Tuesday: Performance Check

**Time:** 15 minutes  
**Tool:** GSC → Search Results → Performance

| Task | Action | If Issue Found |
|---|---|---|
| Check impression trends | Compare to previous week | Identify if drop is seasonal or technical |
| Check click trends | Compare to previous week | Investigate CTR changes, title/description issues |
| Monitor target keyword positions | Focus on positions 4-20 (quick wins) | Identify pages to optimize for ranking improvement |
| Check for unexpected drops (>20%) | Investigate cause | Could be technical issue, algorithm update, or competitor movement |

### 1.3 Wednesday: Core Web Vitals Check

**Time:** 10 minutes  
**Tool:** GSC → Experience → Core Web Vitals

| Task | Action | If Issue Found |
|---|---|---|
| Check for new "Poor" URLs | Look at URLs that moved from "Good" to "Poor" | Investigate specific page issues (large images, JS errors, layout shifts) |
| Verify no new mobile usability issues | Check Mobile Usability report | Fix mobile rendering issues |
| Check for new security warnings | Security Issues report | Act immediately if security issues found |

### 1.4 Thursday: Structured Data Check

**Time:** 10 minutes  
**Tool:** GSC → Enhancements → Rich Results

| Task | Action | If Issue Found |
|---|---|---|
| Check for new schema errors | Rich Results report | Fix schema issues, validate with Rich Results Test |
| Verify FAQ rich result impressions | Check if FAQ pages are getting rich result impressions | If not: check FAQ schema validity |
| Check for dropped rich results | Previously appearing rich results that disappeared | Investigate schema errors or content changes |

### 1.5 Friday: Backlink Check

**Time:** 15 minutes  
**Tool:** GSC → Links → External links (or Ahrefs/SEMrush)

| Task | Action | If Issue Found |
|---|---|---|
| Check for new referring domains | Review new backlinks | Assess quality, add to link building pipeline |
| Check for lost backlinks | Identify lost links | Attempt to recover (contact webmaster) |
| Check for toxic backlinks | Review link quality | Disavow toxic links if necessary |

---

## 2. Monthly Review Checklist

### 2.1 Month-End SEO Review

**Total time:** 2-3 hours

#### 2.1.1 Indexation Review

- [ ] Total indexed pages: Compare to sitemap count (should be ~870+)
- [ ] Indexed vs. not indexed ratio: Target >80% of submitted URLs indexed
- [ ] Coverage errors: Zero errors in "Error" category
- [ ] Coverage warnings: Address all warnings
- [ ] Duplicate pages: Resolve any new canonical conflicts
- [ ] Orphan pages: Identify pages not linked from anywhere (use crawl tool)
- [ ] Redirect chains: Ensure no chains >2 hops

#### 2.1.2 Ranking Review

- [ ] Export top 50 query positions from GSC
- [ ] Track changes in average position for target keywords
- [ ] Identify keywords that moved up >5 positions (learn why)
- [ ] Identify keywords that moved down >5 positions (investigate cause)
- [ ] Check for new ranking competitors in top 10
- [ ] Review impression share for target keywords

#### 2.1.3 Content Review

- [ ] Review content freshness (last updated dates on key pages)
- [ ] Identify thin content pages (< 300 words) for expansion
- [ ] Check for duplicate meta descriptions
- [ ] Check for duplicate title tags
- [ ] Verify all product pages have unique, descriptive titles
- [ ] Review internal linking: identify pages with no internal links

#### 2.1.4 Technical Review

- [ ] Run `npm run seo:audit` — ensure zero errors
- [ ] Run `npm run verify-schemas` — ensure all schemas pass
- [ ] Check Lighthouse scores on key pages
- [ ] Verify HTTPS on all pages (no mixed content)
- [ ] Check robots.txt for unintended changes
- [ ] Verify canonical tags on all key pages
- [ ] Check for broken images (404 image responses)

#### 2.1.5 Backlink Review

- [ ] New referring domains this month: Count and quality assessment
- [ ] Lost backlinks: Attempt recovery
- [ ] Toxic backlinks: Review and disavow if needed
- [ ] Competitor backlink comparison: Identify new opportunities
- [ ] Anchor text diversity: Ensure natural distribution

#### 2.1.6 Structured Data Review

- [ ] All Product schemas valid (after deployment)
- [ ] All FAQ schemas valid
- [ ] All HowTo schemas valid
- [ ] Rich Results Test on key pages
- [ ] Schema.org validator check
- [ ] New schema additions planned

#### 2.1.7 Performance Review

- [ ] PageSpeed Insights on top 5 landing pages
- [ ] Core Web Vitals trends (improving or degrading?)
- [ ] Bundle size trends (increasing or stable?)
- [ ] New performance issues identified

---

## 3. Quarterly Audit Schedule

### 3.1 Q1 (End of March)

**Technical SEO Deep Dive:**
- [ ] Full site crawl with Screaming Frog / Ahrefs
- [ ] Identify and fix all 404 errors
- [ ] Identify and fix all redirect chains
- [ ] Audit all canonical tags for consistency
- [ ] Review hreflang implementation
- [ ] Check for duplicate content across product/corridor pages
- [ ] Audit robots.txt for unintended blocks
- [ ] Review XML sitemaps for completeness and accuracy

**Content Audit:**
- [ ] Content gap analysis vs. competitors
- [ ] Identify thin content pages for expansion
- [ ] Identify outdated content for refresh
- [ ] Review content for E-E-A-T signals
- [ ] Check for missing FAQ sections
- [ ] Review internal linking patterns

**Authority Audit:**
- [ ] Full backlink profile analysis
- [ ] Competitor backlink comparison
- [ ] Identify high-value link building opportunities
- [ ] Review directory listings for completeness
- [ ] Check association memberships status

### 3.2 Q2 (End of June)

**International SEO Audit:**
- [ ] Review hreflang coverage vs. target markets
- [ ] Check GSC International Targeting report
- [ ] Review per-market keyword performance
- [ ] Check for hreflang implementation errors
- [ ] Plan locale expansion for next quarter
- [ ] Review market-specific content quality

**GEO/AEO Audit:**
- [ ] Check AI citation in target queries
- [ ] Review llms.txt freshness
- [ ] Verify AI crawler access (server logs)
- [ ] Check structured data for AI extraction
- [ ] Update FAQ content based on new buyer questions
- [ ] Review entity graph consistency

### 3.3 Q3 (End of September)

**Competitive Analysis:**
- [ ] Competitor ranking audit
- [ ] Competitor content gap analysis
- [ ] Competitor backlink analysis
- [ ] New competitor identification
- [ ] Market share analysis (organic visibility)
- [ ] Feature gap analysis (what do competitors have that we don't?)

**Content Strategy Review:**
- [ ] Review 90-day content roadmap progress
- [ ] Plan Q4 content priorities
- [ ] Identify new content opportunities from search data
- [ ] Review content production velocity vs. plan
- [ ] Assess content quality (readability, depth, uniqueness)

### 3.4 Q4 (End of December)

**Annual Review:**
- [ ] Year-over-year organic traffic comparison
- [ ] Year-over-year keyword ranking comparison
- [ ] Year-over-year backlink growth
- [ ] Year-over-year Core Web Vitals improvement
- [ ] Review annual goals vs. actual results
- [ ] Plan next year's SEO strategy
- [ ] Budget planning for next year

---

## 4. Content Freshness Protocol

### 4.1 Freshness Signals

Search engines use these signals to determine content freshness:

| Signal | Implementation |
|---|---|
| **Published date** | `<article>` with `datePublished` in schema |
| **Last modified date** | `<article>` with `dateModified` in schema |
| **Content updates** | Actual text changes, not just date changes |
| **New sections** | Adding new Q&A pairs, updated statistics |
| **New internal links** | Linking to newly published content |

### 4.2 Content Freshness Schedule

| Content Type | Refresh Frequency | Refresh Actions |
|---|---|---|
| **Homepage** | Quarterly | Update statistics, testimonials, announcement section |
| **Product pages** | Bi-annually | Update specifications, pricing context, certification info |
| **Category pages** | Bi-annually | Update product counts, featured products, descriptions |
| **Market/corridor pages** | Quarterly | Update transit times, regulatory changes, market statistics |
| **Export process page** | Annually | Update process steps, documentation requirements |
| **Trade intelligence** | Monthly | Update data, charts, seasonal information |
| **Quality/packaging/logistics** | Annually | Update specs, standards, processes |
| **About page** | Annually | Update team info, certifications, milestones |
| **Buyer guides** | Annually | Update regulations, pricing context, market data |

### 4.3 Freshness Implementation

**Adding "Last Updated" Dates:**
```html
<article>
  <header>
    <h1>Basmati Rice Grades: 1121 vs 1509 vs Pusa</h1>
    <p>
      <time datetime="2026-01-15" itemprop="datePublished">
        Published: January 15, 2026
      </time>
      <span itemprop="dateModified">
        Last updated: December 2026
      </span>
    </p>
  </header>
  ...
</article>
```

**Adding JSON-LD dates:**
```json
{
  "@type": "Article",
  "headline": "Basmati Rice Grades: 1121 vs 1509 vs Pusa",
  "datePublished": "2026-01-15",
  "dateModified": "2026-12-01"
}
```

---

## 5. Broken Link Monitoring

### 5.1 Internal Broken Links

**Detection:**
- Run `npm run seo:audit` — includes internal link validation
- Use Screaming Frog or Ahrefs Site Audit monthly
- Check Cloudflare analytics for 404 responses

**Remediation:**
- Fix broken internal links immediately
- Set up 301 redirects for URLs that have moved
- Update sitemap to remove URLs that return 404
- Monitor 404 page for user navigation patterns

### 5.2 External Broken Links

**Detection:**
- Monthly crawl for external links (links to other sites)
- Check if linked resources still exist (HTTP 200)
- Identify sites that have gone offline

**Remediation:**
- Replace broken external links with working alternatives
- Remove links to defunct resources
- Consider linking to archived versions (Wayback Machine) if original is gone

### 5.3 Backlink Monitoring

- Monthly check for lost backlinks (GSC → Links)
- Identify high-value backlinks that were lost
- Attempt recovery by contacting the linking site
- If recovery fails, find alternative link building opportunities

---

## 6. Sitemap Regeneration Triggers

### 6.1 Automatic Triggers (Build Pipeline)

Sitemaps should be regenerated automatically on every production build via `scripts/verify-schemas.mjs` or `scripts/prerender-static.mjs`.

### 6.2 Manual Triggers

Regenerate sitemaps when:

| Event | Action |
|---|---|
| New product page added | Run `npm run verify-schemas` |
| New market/corridor page added | Run `npm run verify-schemas` |
| Product slug renamed | Run `npm run verify-schemas` (old URL will be removed) |
| New locale added | Run `npm run verify-schemas` (add locale pages) |
| Product removed | Run `npm run verify-schemas` (remove URL) |
| Sitemap schema validation fails | Fix issue, regenerate |
| Build after content updates | Automatic via CI/CD |

### 6.3 Sitemap Validation After Regeneration

After regenerating sitemaps:
- [ ] Verify `sitemap-index.xml` lists all child sitemaps
- [ ] Verify child sitemaps are valid XML
- [ ] Verify no noindex URLs are included
- [ ] Verify no duplicate URLs within sitemaps
- [ ] Verify no redirect URLs (only final destinations)
- [ ] Submit updated sitemaps to GSC and Bing

---

## 7. Schema Validation Schedule

### 7.1 Automated Validation (Every Build)

```bash
npm run verify-schemas
```

This script validates:
- JSON-LD syntax on all pages
- Schema.org compliance for all deployed schema types
- Sitemap structure and content
- Noindex/sitemap consistency

### 7.2 Manual Validation

| Task | Frequency | Tool |
|---|---|---|
| Rich Results Test on homepage | Monthly | https://search.google.com/test/rich-results |
| Rich Results Test on product pages | Monthly | Rich Results Test (sample 5 products) |
| Rich Results Test on market pages | Monthly | Rich Results Test (sample 3 markets) |
| Schema.org validator | Quarterly | https://validator.schema.org/ |
| Bing Markup Validator | Quarterly | Bing Webmaster Tools |

### 7.3 Schema Error Remediation

When schema errors are found:
1. Identify the specific error (missing required property, invalid value, etc.)
2. Fix the schema in the component
3. Rebuild and revalidate
4. Use URL Inspection in GSC to verify Google sees the corrected schema
5. Monitor Rich Results report for resolution

---

## 8. Performance Monitoring

### 8.1 Continuous Monitoring

| Task | Frequency | Tool | Action Trigger |
|---|---|---|---|
| Lighthouse CI | Every commit | `lighthouse-ci` in CI | Fail build if scores drop below target |
| PageSpeed Insights | Weekly | pagespeed.web.dev | Alert if LCP > 2.5s, CLS > 0.1 |
| Core Web Vitals (GSC) | Weekly | GSC | Alert if new "Poor" URLs appear |
| Bundle size tracking | Every build | Vite bundle analyzer | Alert if bundle increases > 5% |
| Uptime monitoring | Continuous | UptimeRobot / Cloudflare | Alert if site goes down |

### 8.2 Performance Review Cadence

| Review Type | Frequency | Scope |
|---|---|---|
| **Per-commit** | Every PR/commit | Lighthouse CI regression check |
| **Weekly** | Every Monday | GSC Core Web Vitals, PageSpeed Insights spot check |
| **Monthly** | End of month | Full Lighthouse audit on top 10 pages |
| **Quarterly** | End of quarter | WebPageTest from 5 locations, bundle analysis, full performance audit |

### 8.3 Performance Regression Protocol

When a performance regression is detected:
1. Identify the commit that caused the regression
2. Analyze what changed (new component, new dependency, larger images)
3. Roll back or optimize the specific change
4. Verify fix restores previous performance
5. Document the regression and fix for future reference

---

## 9. Incident Response

### 9.1 Incident Types and Response

| Incident | Detection | Response Time | Action |
|---|---|---|---|
| **Site down (5xx errors)** | Uptime monitoring + GSC | Immediate | Check Cloudflare Pages status, redeploy if needed |
| **Index drop (>20% URLs lost)** | GSC Coverage report | 4 hours | Identify cause (noindex, robots.txt, crawl error), fix immediately |
| **Manual penalty** | GSC Manual Actions | Immediate | Review penalty reason, fix issue, submit reconsideration request |
| **Security breach** | GSC Security Issues | Immediate | Take site offline if needed, fix vulnerability, request review |
| **Structured data mass error** | GSC Rich Results | 24 hours | Fix schema errors, validate, monitor recovery |
| **Core Web Vitals degradation** | GSC Core Web Vitals | 1 week | Identify cause, optimize, monitor improvement |
| **Hacked content** | GSC Security / manual discovery | Immediate | Clean site, secure vulnerabilities, submit reconsideration |

### 9.2 Incident Response Checklist

- [ ] Identify the issue and scope (how many pages affected?)
- [ ] Document the issue with screenshots and evidence
- [ ] Identify the root cause
- [ ] Implement the fix
- [ ] Verify the fix resolves the issue
- [ ] Monitor for recovery (GSC, Bing WMT)
- [ ] Document the incident and resolution
- [ ] Implement preventive measures

### 9.3 Escalation Path

| Severity | Escalation |
|---|---|
| Site down | DevOps / Cloudflare Pages |
| Index drop | SEO lead + DevOps |
| Manual penalty | SEO lead + legal/compliance |
| Security breach | Security team + SEO lead |
| Performance degradation | Frontend team + SEO lead |

---

## 10. Version Control Best Practices

### 10.1 Git Workflow

**IMPORTANT: Do not force push or rebase/amend/squash commits that are already pushed to the connected branch. This rewrites history on Lovable's side and the user may lose project history.**

| Practice | Guideline |
|---|---|
| **Branch strategy** | Work on feature branches, merge to main via PR |
| **Commit messages** | Descriptive, include SEO context: `feat: add Product schema to onion product page (#123)` |
| **Commit frequency** | Commit at logical checkpoints (after each schema addition, after each content update) |
| **Pull requests** | Include SEO impact summary in PR description |
| **No force push** | Never force push to main branch |

### 10.2 SEO-Specific Commit Practices

**When committing SEO changes:**
- Commit each schema type addition separately
- Commit each content section update separately
- Include test results in commit message or PR description
- Tag releases with SEO milestone versions (e.g., `v1.0-seo-foundation`)

### 10.3 Pre-Deployment Verification

Before merging to main:
- [ ] `npm run build` completes successfully
- [ ] `npm run seo:audit` passes
- [ ] `npm run verify-schemas` passes
- [ ] Lighthouse CI scores meet targets
- [ ] No console errors in browser
- [ ] Manual spot-check of affected pages

---

## 11. Pre-Deployment Checklist

### 11.1 Content Changes

- [ ] All new content has been proofread
- [ ] No placeholder text remains
- [ ] Product names and specifications are accurate
- [ ] Contact information is current
- [ ] Internal links are correct (no broken links)
- [ ] Images have alt text
- [ ] Meta titles are unique (50-60 chars)
- [ ] Meta descriptions are unique (150-160 chars)
- [ ] Canonical URLs are set correctly
- [ ] hreflang links are correct (if applicable)

### 11.2 Technical Changes

- [ ] `npm run build` succeeds without errors
- [ ] `npm run seo:audit` exits with code 0
- [ ] `npm run verify-schemas` passes all validations
- [ ] Lighthouse CI scores meet targets
- [ ] No console errors in browser
- [ ] No mixed content warnings
- [ ] All new pages return HTTP 200 (not 404/500)
- [ ] Redirects work correctly (301, not 302)
- [ ] New pages are included in sitemaps
- [ ] No noindex pages in sitemaps

### 11.3 Schema Changes

- [ ] New schema is valid JSON
- [ ] New schema passes Rich Results Test
- [ ] New schema passes schema.org validator
- [ ] Required properties are included
- [ ] No fabricated data in schema
- [ ] `@id` references are consistent
- [ ] `@context` is correct

### 11.4 Post-Deployment Verification

- [ ] Site loads correctly in production
- [ ] All new pages are accessible
- [ ] Sitemaps are regenerated and submitted
- [ ] GSC shows new pages as "Valid"
- [ ] No new errors in GSC Coverage report
- [ ] Rich Results test passes on new pages
- [ ] Performance scores are within targets
- [ ] No 404 errors in server logs

---

## Appendix A: Monthly Maintenance Calendar

| Week | Monday | Tuesday | Wednesday | Thursday | Friday |
|---|---|---|---|---|---|
| **Week 1** | Coverage check | Performance check | Core Web Vitals | Structured data | Backlinks |
| **Week 2** | Coverage check | Performance check | Core Web Vitals | Structured data | Backlinks |
| **Week 3** | Coverage check | Performance check | Core Web Vitals | Structured data | Backlinks |
| **Week 4** | Coverage check | Performance check | Core Web Vitals | Structured data | Backlinks + Monthly review |

---

## Appendix B: Quick Reference Commands

```bash
# SEO audit (title, description, canonical, JSON-LD checks)
npm run seo:audit

# Schema validation + sitemap generation
npm run verify-schemas

# Static page prerendering
npm run prerender-static

# SEO crawl simulation
npm run crawl-seo

# Build for production
npm run build

# Lighthouse CI
npx lighthouse https://www.sheshaanglobal.com --chrome-flags="--headless"
```

---

*SEO maintenance guide for Sheshaan Global. All team members maintaining the site should be familiar with this guide.*
