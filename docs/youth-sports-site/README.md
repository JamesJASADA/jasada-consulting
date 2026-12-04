# Youth Sports Site introduction: project record

Branch: `feature/youth-sports-site-intro` (not pushed, not merged, not deployed).

This folder documents the introduction of Youth Sports Site as a JASADA product on jasada.com.

| File | Purpose |
|---|---|
| `README.md` | What was built, decisions, open items, deployment and rollback |
| `TEST-RESULTS.md` | Verification results for this change |
| `TWILIO-REGISTRATION-WORKSHEET.md` | Internal worksheet for Twilio toll-free verification. **Not public site content.** |

## What was added

Public pages (static, no authentication, no database, no API routes, no new dependencies):

- `/youth-sports-site` product overview
- `/youth-sports-site/privacy` platform privacy policy
- `/youth-sports-site/terms` platform terms of service
- `/youth-sports-site/sms-terms` SMS program terms
- `/youth-sports-site/sms-opt-in` public demonstration of the intended consent workflow (static mockups, fictional data, no form controls)
- `/youth-sports-site/support`
- `/robots.txt` and `/sitemap.xml`

Corporate site changes:

- Header: "Youth Sports Site" item; existing `#anchor` links changed to `/#anchor` so they work from every page; calendar icon now navigates to `/#contact`.
- Home page: placeholder wording replaced ("New Website Coming Soon" removed; "(Add historical expertise here)" replaced with copy drawn only from the existing company history), and a Products section added.
- Footer extracted to `components/SiteFooter.tsx` and extended with Youth Sports Site links.
- `lib/site.ts`: hero heading, expertise copy, site URL. `metadataBase` set in `app/layout.tsx`.

Where things live: copy and shared constants are in `lib/youth-sports-site.ts` (contact email, program name, "last updated" date, navigation list that also feeds the footer and sitemap). Styles for the new pages are in `app/product-pages.css`; `globals.css` is unchanged.

## Design rules followed

- Organization-neutral: no participating organization is named, linked or branded. The demonstration uses a fictional "Example Youth Organization" and "Alex Example".
- Public contact is `contact@jasada.com` only (from `SITE.contactEmail`). No street address, personal phone number or EIN is published.
- Capabilities are described as "designed to support". No certifications, security guarantees, retention periods, fees, liability limits, termination or governing-law terms are stated.
- Controller/processor status is described in plain language and explicitly not asserted as a legal classification.
- The opt-in demonstration is labelled as mockups and not as screenshots of a working implementation. Keyword handling and automated responses are not presented as verified behavior.

## Decisions awaiting owner approval before production publication

1. **Policy and terms text.** Drafts are ready for review (`privacy`, `terms`, `sms-terms`). "Last updated" is set to December 3, 2026 (`YSS.lastUpdated`); update it when you approve publication.
2. **Legal name.** Pages use "JASADA, LLC" as published today. Confirm the exact registered legal name.
3. **Legal review (recommended, not a blocker to testing).** Particularly the sentence "this information won't be shared with any third parties" (Twilio-required verbatim text) alongside the description of service-provider processing, and the youth participant information section.
4. **Formal controller/processor classification** for JASADA is left undetermined and needs review.
5. **Google wording** (privacy policy section 5) was qualified before publication: it now says sign-in with Google and Google integrations "may" be available, describes access as "intended" to be limited to what an administrator authorizes, and no longer claims adherence to the Google API Services User Data Policy or Limited Use. Before any Google API scope that handles Google user data goes live, review that policy's requirements and update this section to match the verified implementation.
6. **Service providers** are described by category and not named. Decide whether to name them (for example the SMS and hosting providers) once confirmed.
7. **Statements phrased as design intent** ("designed to keep a record of consent", "intended to identify that organization"). Confirm or soften as the real implementation is documented.
8. **Misuse wording** in the terms ("JASADA and participating organizations may take appropriate steps to address misuse") is deliberately minimal and is not a termination provision. Confirm.
9. **Home-page expertise copy** is new wording derived from the published history. Confirm you are comfortable with it.

## Missing information (not blocking the website)

- Exact legal entity name and state of formation.
- Any additional public mailboxes (only `contact@jasada.com` is used).
- Verified screenshots of the real Youth Sports Site consent workflow (needed for Twilio, see worksheet).
- Whether the product pages should be linked from the header on mobile (hamburger menu deferred by request; mobile access is via the home page Products section, the footer, and the product navigation).

## Out-of-scope follow-up: possible SPF issue (infrastructure)

Observation only, no changes made:

- `jasada.com` MX points to Microsoft 365 (`jasada-com.mail.protection.outlook.com`).
- The SPF record is `v=spf1 include:secureserver.net -all`, which only authorizes GoDaddy servers.
- If mail from `contact@jasada.com` is sent through Microsoft 365, it may fail SPF (and `-all` is a hard fail). No `_dmarc` record was found.
- DNS is hosted at GoDaddy (`ns01/ns02.domaincontrol.com`), with the A record pointing to Vercel.

Recommended follow-up (separate task, owner decision): confirm how outgoing mail for `jasada.com` is sent, then update SPF (and consider DKIM/DMARC) accordingly. This matters because `contact@jasada.com` is now the public privacy, support and SMS help address.

## Deployment and rollback

- Vercel project `jasada-consulting` is connected to GitHub `JamesJASADA/jasada-consulting`; production branch is `main`. **Merging to `main` publishes to jasada.com.**
- Nothing has been pushed. Sequence once authorized: push the feature branch (creates a Vercel preview; previews may require Vercel login), review, then merge to `main`, then verify production with `BASE_URL=https://jasada.com npm run verify:site`.
- Rollback: Vercel instant rollback to the previous production deployment (`jasada-consulting-i46758sh6`), or `git revert` the merge commit and push.
- No environment variables, DNS or project settings need to change for this release.

## Running the checks

```bash
npm run lint
npx tsc --noEmit
npm run build
npx next start -p 3100            # separate terminal
BASE_URL=http://localhost:3100 npm run verify:site
```

Note: this repo's `docs/` folder is not served by the website. If the GitHub repository is public, the Twilio worksheet in this folder is public too; it contains no EIN, credentials or personal details.
