# J02: Technical SEO improvements

Status: **published to production on 2026-12-03** at https://jasada.com.

- Branch: `feature/j02-technical-seo` (kept on GitHub). Feature commit `dcb2d56`; merge commit on `main`: `a2fccf7`.
- Production deployment: `jasada-consulting-3q5o9mh7f` (Ready; aliases `jasada.com`, `www.jasada.com`).
- Previous production deployment, for rollback: `jasada-consulting-l4lbc0eb1`.
- Domain redirect: set on the Vercel project domain `www.jasada.com` (no code, no DNS).
- Input: *JASADA and Youth Sports Site: Independent SEO Analysis* (crawled 2026-12-03 about 6:53 PM, before the J01 homepage refresh went live at about 8:05 PM).

## Rollback

| What | How |
|---|---|
| Code (metadata, JSON-LD, share image, heading, sitemap) | Vercel: promote `jasada-consulting-l4lbc0eb1`, or `git revert -m 1 a2fccf7` and push `main` |
| `www` redirect | `vercel api /v9/projects/jasada-consulting/domains/www.jasada.com -X PATCH -F redirect=null --scope jamesjasadas-projects` (or clear the redirect on the domain in the Vercel dashboard). Never done through DNS. |

## What changed

| Area | Change |
|---|---|
| Homepage canonical | `https://jasada.com` (Next.js omits the trailing slash on the root; equivalent URL). The sitemap uses the same form. |
| Homepage title | "JASADA, LLC \| Business Consulting and Technology Since 1983" (59 characters) |
| Homepage description | "JASADA, LLC provides business consulting and technology guidance, working with selected partners and clients since 1983. Home of the Youth Sports Site platform." (160) |
| Homepage H1 | **Unchanged**: "Experience. Innovation. Delivering value." (owner decision) |
| Youth Sports Site title | "Youth Sports Site \| Youth Sports Management Software" (52). Set as an absolute title, so no "\| JASADA, LLC" suffix is added. |
| Youth Sports Site description | "A JASADA platform designed to help independent youth sports organizations manage websites, teams, rosters, schedules, documents and member communications." (154) |
| Policy, terms, SMS terms, opt-in and support titles and descriptions | **Unchanged** (verified exact text) |
| Open Graph and Twitter | On all 7 pages: `og:title`, `og:description`, `og:url` (= canonical), `og:type`, `og:site_name`, `og:locale`, `og:image` (1200x630, with alt text), `twitter:card=summary_large_image`, title, description, image |
| Share image | `app/opengraph-image.png` and `app/twitter-image.png`: the existing white-and-gold emblem (`public/WhtGldEmblem.jpg`, uniform scale, original proportions, black matte trimmed only) on black with "JASADA, LLC" and "Business consulting and technology · Established 1983". Reproducible with `docs/j02-technical-seo/make-share-image.py`. |
| Structured data | Homepage: one `Organization` (name, url, logo, description matching the visible "Today" milestone, `contact@jasada.com`). The six Youth Sports Site pages: one `BreadcrumbList` each, matching the visible breadcrumb. |
| Heading consistency | Overview H2 "Member communications" (duplicated the capability card H3) is now "How member communications work". No other body text changed on any page. |
| Sitemap | `lastmod` 2026-12-03 only for the privacy policy, terms and SMS terms (each shows "Last updated: December 3, 2026"; derived from `YSS.lastUpdated`). No `lastmod` elsewhere because no reliable date exists. |
| `www.jasada.com` | Permanent 308 redirect to `https://jasada.com`, path and query preserved |

Implementation notes: `lib/seo.ts` holds the shared strings, `pageMetadata()` helper and JSON-LD data; `components/JsonLd.tsx` renders JSON-LD (escapes `<`). Next.js shallow-merges metadata, so a page that sets `openGraph` does not inherit the root image files; `pageMetadata()` therefore lists the share image explicitly on every page. No new dependencies, routes or functionality.

## Original SEO findings

| Report finding | Status |
|---|---|
| Collapsed "Quick history" preview cut off and repeated on expand (H8) | **Resolved by J01** |
| "Call us today" with email-only contact (H9) | **Resolved by J01** ("contact us today" links to the contact section) |
| Homepage H1 "Experienced Consulting" is generic | **Partly addressed by J01** (new tagline H1 and a services heading). Title and description, which still said "Experienced Consulting", resolved by J02. H1 intentionally kept. |
| Homepage has no canonical (H1) | **Resolved by J02** |
| www serves a duplicate of the apex (H2) | **Resolved by J02** |
| No Open Graph or Twitter metadata (H3) | **Resolved by J02** |
| No structured data (H4) | **Resolved by J02** for Organization and BreadcrumbList; Product and SoftwareApplication deferred |
| Homepage title, H1 and description say nothing about services (H5) | **Resolved by J02** for title and description; H1 intentionally unchanged |
| Youth Sports Site title and description lack category language (H6) | **Resolved by J02** |
| Sitemap has no `lastmod` (H7) | **Resolved by J02** where a reliable date exists (3 pages); intentionally omitted for the other 4 |
| Duplicate "Member communications" heading | **Resolved by J02** |
| Expand Youth Sports Site content (M1), FAQ, feature pages, screenshots | **Deferred** (product marketing content; not approved) |
| SoftwareApplication or Product schema | **Deferred** (no pricing, availability, rating or review data exists; none invented) |
| `sameAs` links, external profiles, Search Console and Bing Webmaster verification | **Deferred** (no official profiles exist; verification is an owner action) |
| Breadcrumb tap-target size (Youth Sports Site mobile accessibility 96) | **Not addressed** (mobile redesign out of scope); score unchanged at 96 |
| Lighthouse "unused CSS and JS", render-blocking resources | **Not addressed** (not part of J02) |

Search visibility, rankings and keyword volumes remain unmeasured; none are claimed.

## Lighthouse (Lighthouse 12.8.2, Chrome headless, same machine, median of 3 runs each, against https://jasada.com)

The report's own numbers (single run, other machine, pre-J01) are not directly comparable: home mobile 97/100/100/100, LCP 2.3 s; Youth Sports Site mobile 98/96/100/100, LCP 2.2 s. Baseline below was measured after J01 and before J02; "After" was measured after J02 and the redirect.

| Page and profile | Perf | A11y | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Home, mobile | 92 to 93 | 100 to 100 | 100 to 100 | 100 to 100 | 3.26 s to 3.19 s | 0.001 to 0.001 | 14 to 28 ms |
| Home, desktop | 100 to 100 | 100 to 100 | 100 to 100 | 100 to 100 | 0.63 s to 0.66 s | 0.001 to 0.001 | 0 to 0 ms |
| Youth Sports Site, mobile | 92 to 92 | 96 to 96 | 100 to 100 | 100 to 100 | 3.26 s to 3.27 s | 0.001 to 0.001 | 14 to 45 ms |
| Youth Sports Site, desktop | 100 to 100 | 100 to 100 | 100 to 100 | 100 to 100 | 0.65 s to 0.65 s | 0.002 to 0.002 | 0 to 0 ms |

Reading the results:

- The Lighthouse SEO score was already 100 before J02, so it cannot show J02's improvement. J02's effects are shown by the acceptance checks (canonical, social tags, structured data, redirect, lastmod), not by the score.
- J02 made no meaningful performance change. Mobile TBT rose by 14 to 31 ms, within run-to-run noise and far below the 200 ms "good" threshold; the JSON-LD is a few hundred bytes.
- Mobile LCP is about 3.2 s on this machine (the report measured 2.3 s on a different one). The LCP element on the homepage is the hero emblem; on the Youth Sports Site page it is the lead paragraph. Any J01-related difference from the report cannot be separated from the machine difference; this is noted and not optimized in J02.
- Raw per-run reports are not committed. Medians are in `lighthouse-baseline-summary.json` and `lighthouse-after-summary.json`.

## Verification

| Check | Result |
|---|---|
| `npm run lint`, `npx tsc --noEmit`, `npm run build` | Pass (12 routes, all static, including the two share images) |
| `npm run verify:site`, local production build | ALL CHECKS PASSED (552 checks; 374 before J02) |
| `BASE_URL=https://jasada.com npm run verify:site`, after deploy | ALL CHECKS PASSED (552) |
| `CHECK_WWW=1 BASE_URL=https://jasada.com npm run verify:site`, after redirect | ALL CHECKS PASSED (560) |
| Policy and SMS documentation bodies versus the previous production content | Text identical for privacy, terms, SMS terms, SMS opt-in and support; the overview differs only by the H2 rename |
| Public access without credentials | `/youth-sports-site/sms-opt-in`, `/sms-terms`, `/privacy`, `/terms`, `/support`, the overview, `robots.txt`, `sitemap.xml` and both share images return 200 |
| Redirect | `https://www.jasada.com/`, `/youth-sports-site/sms-opt-in` and `/youth-sports-site/privacy?ref=seo&x=1` each return 308 to the same path and query on `jasada.com`; `http://www` goes to `https://www` and then to the apex; the apex returns 200 (no loop) |
| New acceptance checks | exact titles and descriptions, unique titles, canonical = og:url, full Open Graph and Twitter set, share images are 1200x630 PNGs, JSON-LD types and properties (no telephone, address, ratings, reviews, offers, prices, `sameAs`, `foundingDate`, SoftwareApplication or Product), breadcrumb data equals the visible breadcrumb, no repeated heading text, `lastmod` only on the three dated pages, no Knockouts references |

Not done by design: DNS, email configuration, Twilio, other projects. The Twilio registration content (privacy, SMS terms, opt-in demonstration) was not changed.
