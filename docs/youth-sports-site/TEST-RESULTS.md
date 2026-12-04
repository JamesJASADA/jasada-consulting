# Test results

Date: 2026-12-03. Branch `feature/youth-sports-site-intro`. Tested against a local production build (`next build` then `next start -p 3100`) in the Cursor browser. The sections below record pre-publication (local and preview) and production results.

| Check | Result |
|---|---|
| `npm run lint` (ESLint) | Pass, no warnings |
| `npx tsc --noEmit` | Pass |
| `npm run build` | Pass. All routes prerendered as static: `/`, six `/youth-sports-site/*` pages, `/robots.txt`, `/sitemap.xml` |
| `npm run verify:site` (213 automated checks, local) | **All pass** (details below). Re-run after the pre-publication Google wording change: 213/213. |
| Homepage regression | Visible text diff of live jasada.com vs. local home shows only the intended changes: header "Youth Sports Site" item, hero heading, expertise copy, Products section, footer links. All other sections, the emblem, trademark notices and `mailto:` are identical. |
| Desktop browser (about 1440px) | Pass: pages render, header highlights "Youth Sports Site" on product pages, breadcrumb and product navigation present |
| Mobile browser (390px, emulated) | Pass: no horizontal scroll; product navigation, footer links and consent mockup readable |
| Overflow sweep | No horizontal overflow on any of 7 pages at 360, 390, 768, 1056 and 1440px (35 combinations) |
| Header anchors from product pages | `/#welcome`, `/#services`, `/#about`, `/#contact` all resolve; anchor targets exist |
| Calendar icon from a product page | Click navigated to `/#contact` (verified in browser) |
| Keyboard | First Tab focuses the skip link and it becomes visible; no positive `tabindex`; all new links are focusable; mockups contain no focusable controls; one `<h1>`, one `<main>`, labelled `<nav>` landmarks, `lang="en"`, no images without `alt` |
| Public access | All pages are static and require no authentication |

## What `verify:site` covers

- All 6 new routes, home, `robots.txt`, `sitemap.xml` return 200.
- Each page has a title, one h1, a meta description, and (product pages) the expected canonical URL.
- Every internal link resolves; home anchors exist; every `mailto:` is `contact@jasada.com`; each product page links to privacy, terms, SMS terms and support.
- Privacy policy contains the verbatim Twilio non-sharing clause and covers Google, retention, deletion, youth participant information and the contact address.
- SMS terms include: informational/operational purpose, message frequency varies, message and data rates may apply, STOP, HELP, START, UNSTOP, not a condition of participation, carrier liability, privacy link, program name, message types, contact address.
- Opt-in demonstration is labelled as a mockup, states it is not screenshots of an operational implementation, includes the full consent disclosure, and states jasada.com does not collect mobile numbers.
- The product pages contain no `form`, `input`, `textarea` or `select` elements; only fictional 555 phone numbers appear.
- No placeholder text (`TODO`, `TBD`, "coming soon", "under construction"), EIN, street address, unsupported compliance or security claim (HIPAA, SOC 2, GDPR, COPPA, "certified", "encrypt", "compliant"), or email other than `contact@jasada.com` (or fictional `@example.com`).
- No missing space after inline tags (this caught two real defects, now fixed).
- `robots.txt` allows crawling and references the sitemap; the sitemap lists all 7 URLs.

## Additional checks run separately

- A search of source, docs and rendered pages for the names of any other projects or organizations found none.
- Search confirmed the pages contain no organization-specific branding, logos or screenshots; the only image used is the existing JASADA emblem.

## Defects found and fixed during testing

1. A missing space after `</strong>` in the privacy policy and SMS terms (caught by the typography check).
2. The shared footer rendered as a very narrow column on mobile (existing behavior, exposed by the new links); fixed by giving the footer column full width on small screens.
3. In-page anchors landed under the fixed header; added `scroll-margin-top` for sections.

## Known limitations

- Not tested on real devices or other browsers; mobile was emulated in a Chromium-based browser.
- No automated accessibility audit tool (such as axe) was run; checks were structural and keyboard-based.
- Production was tested on 2026-12-03 (see below). Re-run `BASE_URL=https://jasada.com npm run verify:site` after any later change to `main`.
- The mobile hamburger menu is deferred by request. Below about 1056px the header link list is hidden (existing behavior); product pages are reachable from the home Products section, the footer and the product navigation.
- Policy text is a draft pending owner approval and recommended legal review; see `README.md`.
- Carbon spacing utility classes used by the existing home page (`cds--margin-*`, `cds--padding-*`) are not defined in this build, so existing home-page spacing is tight. This was left unchanged to avoid altering the corporate layout; new pages use explicit spacing.

## Preview deployment (2026-12-03)

- Preview `jasada-consulting-fcavfob64` built Ready from branch commit `0f3c8ba`. It is protected by Vercel SSO (HTTP 302 to Vercel login without credentials), so public access cannot be assessed on previews.
- Fetched through `vercel curl`: all 6 product pages, home, `robots.txt` and `sitemap.xml` returned 200, and the visible text of every one matched the locally verified build exactly. The removed Google compliance wording was absent.

## Production deployment (2026-12-03)

Merge commit `1e2deef` on `main`; deployment `jasada-consulting-d60bqwku7`, status Ready, aliased to `jasada.com` and `www.jasada.com`.

| Check | Result |
|---|---|
| `BASE_URL=https://jasada.com npm run verify:site` | **ALL CHECKS PASSED (213/213)** |
| Unauthenticated access | All 6 product pages, `robots.txt` and `sitemap.xml` return 200 to plain `curl` with no credentials; `www.jasada.com` also serves the product pages |
| Metadata | Every product page has a unique title, description and canonical `https://jasada.com/...` URL; no `noindex`; home metadata unchanged |
| `robots.txt` | `Allow: /` and `Sitemap: https://jasada.com/sitemap.xml` |
| `sitemap.xml` | Lists the home page and all 6 product pages |
| Homepage regression | Same sections, emblem, trademark notices and email link; history expander still expands; "Coming Soon" and the "(Add historical expertise here)" placeholder are gone |
| Navigation | Header "Youth Sports Site" link opens the product page; header "Contact" from a product page goes to `/#contact`; calendar icon from a product page goes to `/#contact`; footer links and product navigation resolve on every page (also covered by the script) |
| Layout | No horizontal overflow on any of 7 pages at 360, 390, 768, 1056 and 1440px (35 combinations); mobile consent mockup checked in a 390px emulated viewport |
| Public consent demonstration | `/youth-sports-site/sms-opt-in` loads without authentication, labelled as a mockup with fictional data, with no form controls |
| Organization references | No references to any specific participating organization or other projects on any production page |
| Private information | No EIN, street address, personal phone number, or email other than `contact@jasada.com` (and fictional `@example.com`) on any page |
| Unverified claims | No Google API policy or Limited Use claim, no certification or security guarantee; policy "Last updated" is December 3, 2026 |

## Corporate history and "Why Us?" update (superseded by the homepage refresh; see `docs/homepage-refresh/README.md`)

- ESLint, `tsc` and `next build` pass.
- `npm run verify:site` against a local production build: all checks pass (241), including new checks that each history fact appears exactly once, the IBM historical statement is present, "call us today" is gone, "contact us today" links to `#contact`, and no Knockouts reference exists on any page.
- Browser checks, desktop and 390px: collapsed state shows the full introductory paragraph, expanding adds only the remaining paragraphs (introduction appears once), collapsing restores the original height, no horizontal overflow, link scrolls to the contact section.

## Homepage refresh and final refinements (production, 2026-12-03)

Merge `9ea61f9`, deployment `jasada-consulting-eb66ol9yx`. Full results are in `docs/homepage-refresh/README.md`.

- `BASE_URL=https://jasada.com npm run verify:site`: ALL CHECKS PASSED (374).
- `/youth-sports-site`, `/privacy`, `/terms`, `/sms-terms`, `/sms-opt-in` and `/support` return 200 without authentication on `jasada.com` and `www.jasada.com`; body text of all six is identical to the earlier production content. `robots.txt` and `sitemap.xml` return 200.
- No horizontal overflow: 84 page and width combinations (7 pages by 12 widths).

## J02 technical SEO (production, 2026-12-03)

Merge `a2fccf7`, deployment `jasada-consulting-3q5o9mh7f`. Full results are in `docs/j02-technical-seo/README.md`.

- `verify:site` on production: ALL CHECKS PASSED (552; 560 with the `www` redirect checks).
- Privacy, terms, SMS terms, SMS opt-in and support bodies are text-identical to before; titles and descriptions of those five pages are unchanged. The overview H2 "Member communications" became "How member communications work".
- All Youth Sports Site pages (including `sms-opt-in`, `sms-terms`, `privacy`) return 200 without authentication on `jasada.com`; `www.jasada.com` redirects to the same path on the apex with a 308.
