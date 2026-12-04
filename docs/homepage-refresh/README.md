# JASADA.com homepage refresh

Status: **published to production on 2026-12-03** at https://jasada.com.

- Branch: `feature/homepage-refresh` (kept on GitHub). Merge commit on `main`: `9ea61f9`
  (final-refinements commit `d6de41d`).
- Production deployment: `jasada-consulting-eb66ol9yx` (Ready; aliases `jasada.com`, `www.jasada.com`).
- Previous production deployment, for rollback: `jasada-consulting-k9vrrvxjt` (Vercel instant
  rollback, or `git revert -m 1 9ea61f9` and push).

Scope: the corporate homepage, the shared header and footer, and the supporting
copy. Youth Sports Site content, policies and routes are unchanged.

## Design decisions

**Direction.** A confident, restrained corporate look that leads with age and
experience (established 1983) rather than template components.

- **Palette.** Black (matches the emblem artwork) and warm ink for authority,
  warm paper for reading sections, JASADA gold as the single accent. Gold used
  as text on light backgrounds is darkened (`#705209`) to pass contrast.
- **Type.** A serif display face for headlines and key phrases (system stack:
  Iowan Old Style / Palatino / Georgia, so no font download), IBM Plex Sans
  (already in the build) for body text.
- **Rhythm.** Black hero, paper capabilities, white products with a dark
  product panel, paper history, ink "Why JASADA?", white contact, black footer.
  Section padding is `clamp(3rem, 7vw, 5rem)`: no oversized empty areas.
- **Emblem.** The existing white/gold emblem stays in the hero and footer
  (it is artwork on black). The gold-on-transparent version already in
  `static/` is used once, on the paper contact panel (resized copy in `public/`).
- **No** stock photography, animation, testimonials, customer counts,
  certifications or partner claims.

**Structure** (matches the proposed outline)

1. Header: emblem lockup, five anchor links, gold "Contact us" button.
   Below 1056px a menu button opens a side navigation (closes on link tap,
   overlay tap or Escape). This replaces the previous header that hid its links
   on tablet and mobile with no menu, and the calendar icon labeled "Email us".
2. Hero: "Experience. Innovation. Delivering value.", the 1983 establishment,
   emblem with the original notice, and an Established / Focus / Product strip.
3. Capabilities: three cards (business consulting, technology solutions,
   strategic alliances), each restating what the history and previous site
   already supported.
4. Products: Youth Sports Site, using the approved description, with links to
   the existing policy and support pages. Products are data-driven
   (`PRODUCTS` in `lib/home-content.ts`), so another product is one entry.
5. History: lead paragraph plus a seven-milestone timeline plus the complete
   narrative in a native `<details>` element.
6. Why JASADA?: the original "Why Us?" text, split sentence by sentence into
   four principles and a closing line. Every original sentence appears once.
7. Contact: email button and a link to Youth Sports Site support.
8. Footer: company links, Youth Sports Site links (privacy, terms, SMS terms,
   opt-in demonstration, support), contact address, copyright and the emblem notice.

**History presentation**

- The lead (first two original sentences) is always visible and is not repeated
  when the history is expanded. The expandable narrative continues from it.
- Timeline items use short captions, not the original sentences.
- The visible "Historical" badges were removed in the final refinements. Past
  tense wording carries the meaning, and a note under the timeline reads: "The
  registrations and business relationships described above are historical
  records. Historical IBM relationships do not represent current IBM
  authorizations." The narrative also states that the IBM relationships "are
  part of JASADA, Inc.'s history and do not represent current IBM authorizations."
- The 1983 milestone and the first paragraph of the complete history record the
  Arizona Certificate of Trade Name (from the original certificate): trade name first
  used September 2, 1983; registered with the Arizona Secretary of State
  September 20, 1983; certificate issued September 23, 1983; registration
  number 49709. The February 1989 milestone describes the separate New Mexico
  emblem registration (five three-dimensional figures; a diversified approach
  with unified operating entities). Both are stated as historical facts, not as
  current registrations. The January 1989 creation of JASADA, Inc. is retained.
- Milestones without a stated year use a descriptive label ("Early ventures",
  "IBM-era projects") instead of an invented date.
- The "Today" milestone only restates what the site already supports.

**Source corrections to the original text**: "Speciliast" corrected;
"long term" to "long-term"; "Inventory" lowercased mid-sentence;
"their first customer" to "its first customer"; "February, 1989" to
"February 1989"; double spaces and comma placement. No facts, names or dates changed.

**QA findings addressed (homepage components only)**: no mobile/tablet
navigation; mislabeled header icon; history expandable (truncated teaser,
repeated content on expand, whole-tile button); "call us today"; hash-link
offsets under the fixed header; inconsistent spacing from undefined Carbon
utility classes (homepage and footer now use explicit spacing).

## Open items for review

- Resolved: the owner confirmed the emblem (trademark) was registered with the
  New Mexico Secretary of State.
- **Judgement call to confirm:** in the final refinements the emblem notice, image alt
  text and tooltip (`lib/site.ts`) were reworded from "registered trademark ... (1989)"
  to "The JASADA emblem was registered with the State of New Mexico Secretary of State in
  February 1989", so the page does not imply a currently active registration. Revert in
  `lib/site.ts` if the owner prefers the earlier wording.
- Timeline captions are in the past tense. "Certificate issued" is worded "documented by a
  Certificate of Trade Name issued on September 23, 1983" (the word "certified" is blocked
  by the site's no-unsupported-claims check). The Arizona Secretary of State's name on the
  certificate was not added to the page.
- Resolved: the owner confirmed JASADA Trucking, Inc. was sold and JASADA Venture
  Capital, LLC was shut down, and that neither has a website. Both are now stated
  as past, and neither is linked. No dates
  were given, so none are shown.

## Verification

See `TEST-RESULTS` below and `screenshots/`.

| Check | Result |
|---|---|
| `npm run lint` | Pass |
| `npx tsc --noEmit` | Pass |
| `npm run build` | Pass (10 routes, all static) |
| `npm run verify:site` (local production build) | ALL CHECKS PASSED (374 checks; 213 before this work) |
| Youth Sports Site page bodies vs. production (6 pages) | Text identical |
| Overflow sweep, 12 widths (320 to 1920) by 7 pages | 84 combinations, no horizontal overflow |
| Contrast audit, 100 text elements on the homepage | No failures against WCAG AA |
| Keyboard | Menu button, links and `<details>` operable; Escape closes the menu |
| Landmarks and headings | One `h1`, ordered `h2`/`h3`, labelled navigation landmarks |

| Production, `BASE_URL=https://jasada.com npm run verify:site` | ALL CHECKS PASSED (374) |
| Production, plain `curl` (no credentials), `jasada.com` and `www.jasada.com` | 200 for `/`, all 6 `/youth-sports-site*` pages (including `sms-opt-in`, `sms-terms`, `privacy`), `robots.txt`, `sitemap.xml` |
| Production policy page bodies vs. pre-change content | Text identical on all 6 pages |
| Production content | Hero eyebrow, Arizona facts (registration number 49709), no badges, new copyright, no Knockouts references |
| Browser spot checks (desktop 1440, mobile 390; production mobile menu) | Pass; screenshots `screenshots/r2-*.png` |

Not tested: real devices and screen readers.

Subsequent work: J02 technical SEO is recorded in `docs/j02-technical-seo/README.md` (the homepage title and description changed there; the H1 and design did not).

Follow-up (documentation only, not changed): SPF covers only `secureserver.net` and no DMARC record was found.
