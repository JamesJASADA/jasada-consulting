# Twilio toll-free verification worksheet (internal)

Internal planning aid. Not public site content. Nothing here has been submitted, and no Twilio account was accessed.

**Status (2026-12-03): public pages are published and verified on production** (merge commit `1e2deef`, `npm run verify:site` 213/213 against https://jasada.com).

**Update (2026-12-03, homepage refresh, merge `9ea61f9`):** the corporate homepage, header and footer were redesigned. The six URLs below and their policy text are unchanged (body text verified identical) and were re-verified live without authentication (`verify:site` 374/374 on production). The footer now carries the copyright "Copyright © 1983–2026 JASADA, LLC — All rights reserved." Nothing was submitted to Twilio.

**Update (2026-12-03, J02 technical SEO, merge `a2fccf7`):** the registration was submitted by the owner and is awaiting approval. J02 did not change the text of the privacy policy, SMS terms or SMS opt-in demonstration (verified identical) and the three URLs remain public and unauthenticated. Page metadata (Open Graph, structured data) was added; `www.jasada.com` now redirects (308) to `jasada.com`, so reviewers using either host reach the same page.

## Final public URLs (live, no authentication)

| Page | URL |
|---|---|
| Product | https://jasada.com/youth-sports-site |
| Privacy policy | https://jasada.com/youth-sports-site/privacy |
| Platform terms of service | https://jasada.com/youth-sports-site/terms |
| SMS terms | https://jasada.com/youth-sports-site/sms-terms |
| SMS consent demonstration (mockups) | https://jasada.com/youth-sports-site/sms-opt-in |
| Support | https://jasada.com/youth-sports-site/support |
| Business website (corporate) | https://jasada.com |

## Ready vs. outstanding

**Ready for submission**

- Privacy Policy URL and Terms URL (`/sms-terms`), both public, with the verbatim non-sharing clause, STOP/HELP/START/UNSTOP, message frequency and rates, carrier-liability statement, voluntary-consent statement and the support contact.
- Corporate business website, live and without placeholder or "coming soon" wording.
- Use-case category, use-case description, sample messages and proposed automated-response wording (drafts below).
- Public explanation of the intended consent workflow (supplementary only).

**Outstanding (cannot be completed from the website)**

- Verified screenshots or a hosted document of the real authenticated consent workflow, to use as the opt-in evidence URL. The published demonstration is explicitly mockups and is not that evidence.
- The real consent screen must show the same disclosure and link to the same Privacy and SMS Terms URLs.
- Per-organization end-business details (legal name, EIN, address, contact, website) for each registration.
- JASADA's ISV Primary profile status in Twilio (not accessed).
- Confirmation of actual keyword handling and automated responses (the wording below is proposed, not verified behavior).
- Confirmation of sender naming, message-volume estimate, and a notification email.
- Exact registered legal name of JASADA, LLC.
- Legal review of the published policies (recommended).

Sources: Twilio's Toll-Free Verification Onboarding Guide (help.twilio.com/articles/13264118705051) and Twilio error 30804 documentation, reviewed on 2026-12-03. Re-check before submitting; Twilio's requirements change.

## Verified requirements (from Twilio documentation)

- Registration must identify the **end business** that engages with the consumer: its legal name, website, address, contact and business registration number (EIN in the US). Submissions identifying an ISV or software provider instead are rejected (error 30804). Documented exception: the ISV manages the opt-in and is the sole creator of message content.
- An ISV needs an approved **Primary** profile for itself, and a **Secondary** profile for each end business it registers.
- Since 2026-09-15 new submissions must include separate **Privacy Policy** and **Terms and Conditions** URLs. These must be public, specific to the program, and match the documents shown beside the opt-in call to action.
- The privacy policy must include, verbatim, whenever it mentions sharing: "All the above categories exclude text messaging originator opt-in data and consent; this information won’t be shared with any third parties."
- Terms should include: program/business name, message frequency, product description, support contact, STOP instructions, "Message and data rates may apply", and that wireless carriers are not liable for delayed or undelivered messages.
- Consent must be optional, unchecked by default, and separate from email consent. The call to action must show business name, message type, frequency, rates, STOP/HELP and links to Terms and Privacy.
- Opt-in evidence URL must be public (no login). For flows behind a login, Twilio accepts publicly hosted screenshots or a hosted document of the real flow.
- Multiple use cases each need their own description, opt-in flow and sample message.
- Opt-in confirmation, STOP and HELP responses must include the brand or program name; the confirmation must include rates, frequency, help and opt-out information.
- The business website must be live, without placeholder or "under construction" content.

## Can JASADA register as the platform operator?

**Assessment: probably not as the verified sender.** Participating organizations send the messages and are the businesses members recognize, so each organization is expected to be registered as an end business under JASADA's ISV profile. Publishing the platform-level policies on jasada.com supports those registrations (every submission can point to them) but does **not** remove the per-organization requirement.

Open question for Twilio support: whether JASADA could register for platform-branded messages it sends itself (for example verification codes).

## Recommended field values (draft)

Bracketed items require information or evidence not yet available. Do not submit until they are filled.

| Field | Value |
|---|---|
| Business name (legal) | `[Participating organization's exact legal name]` (not JASADA, unless Twilio confirms an exception) |
| ISV Primary profile | JASADA, LLC `[confirm exact legal name]`, website https://jasada.com |
| Product / program name | Youth Sports Site Text Alerts |
| Business website | `[Participating organization's website]` |
| Business address, contact, EIN | `[From the participating organization / owner. Not published on jasada.com.]` |
| Notification email | `[Owner to provide]` |
| Use case | EVENTS. Consider also TWO_FACTOR_AUTHENTICATION for verification codes (needs its own description, opt-in and sample). Confirm with Twilio support. |
| Message volume | `[Closest Twilio increment to 6-month estimate]` |
| Privacy policy URL | https://jasada.com/youth-sports-site/privacy |
| Terms and conditions URL | https://jasada.com/youth-sports-site/sms-terms (assumption: it carries the required SMS disclosures; the real consent screen must link to this same URL) |
| Opt-in type | Web Form (authenticated) |
| Opt-in evidence URL | `[Public link to verified screenshots of the real authenticated workflow]`. https://jasada.com/youth-sports-site/sms-opt-in is a labeled mockup, not verified evidence, and should be supplementary only. |

### Use-case description (draft)

> Informational and operational text alerts sent by [Organization Name] to adult account holders (coaches, parents and legal guardians, authorized staff) who voluntarily enroll in Youth Sports Site. Messages cover practice and game reminders, tournament information, schedule and location changes, weather delays and cancellations, administrative announcements and mobile number verification codes. No promotional content is sent. Users enroll from the communication preferences of their signed-in account by selecting an unchecked consent checkbox and verifying their mobile number with a one-time code. Youth Sports Site is a software platform operated by JASADA, LLC for independent organizations.

### Sample messages (draft; must match real behavior)

- `EVENTS: [Org Name]: [Team] practice is [Day] at [Time] at [Field]. Msg frequency varies. Msg & data rates may apply. Reply STOP to opt out, HELP for help.`
- `EVENTS: [Org Name]: Weather delay: today's [Team] game at [Field] is delayed. Reply STOP to opt out.`
- `TWO_FACTOR_AUTHENTICATION: [Org Name]: Your verification code is [123456]. Reply STOP to opt out.`

### Automated responses (proposed wording; not verified implementation)

- Enrollment confirmation: `[Org Name] Text Alerts via Youth Sports Site: You're enrolled. Message frequency varies. Msg & data rates may apply. Reply HELP for help, STOP to cancel.`
- STOP (STOP, UNSUBSCRIBE, END, QUIT, HALT): `[Org Name] Text Alerts: You are unsubscribed. No more messages will be sent. Reply START to resubscribe or HELP for help.`
- HELP (HELP, INFO, SUPPORT): `[Org Name] Text Alerts via Youth Sports Site: Help at contact@jasada.com. Msg & data rates may apply. Message frequency varies. Reply STOP to cancel.`
- START / UNSTOP: confirmation using the enrollment wording above. Applies only to a number that previously completed web enrollment and later opted out.

### Additional information (draft)

> Youth Sports Site is a multi-organization platform. This submission is for [Organization Name] as the end business. JASADA, LLC operates the platform and its authenticated opt-in workflow. Consent is optional, separate from email preferences, and not a condition of participation. Public policies: [Privacy URL], [SMS Terms URL]. Workflow evidence: [evidence URL].

## Remaining gaps before submission

See "Outstanding" at the top of this file. Also note the SPF follow-up in `README.md`: support and HELP replies come from `contact@jasada.com`, and a phone or toll-free HELP number is not published.
