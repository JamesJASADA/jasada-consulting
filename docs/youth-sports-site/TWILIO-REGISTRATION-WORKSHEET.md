# Twilio toll-free verification worksheet (internal)

Internal planning aid. Not public site content. Nothing here has been submitted, and no Twilio account was accessed.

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

## Gaps before submission

1. Verified screenshots (or a hosted document) of the actual consent workflow, showing the unchecked checkbox, the full disclosure and links.
2. The real consent screen must display the same disclosure and link to the same Privacy and SMS Terms URLs as published.
3. End-business details for each organization (legal name, EIN, address, contact, website).
4. JASADA Primary compliance profile approved in Twilio (status unknown; not accessed).
5. Confirmation of actual keyword handling and automated responses.
6. Confirmation of sender naming (organization name in messages, as the drafts assume).
7. Support/HELP contact: currently `contact@jasada.com` only. A phone or toll-free HELP number is not published.
8. Owner approval and counsel review of the published policies.
9. See the SPF follow-up in `README.md`: support and HELP replies come from `contact@jasada.com`.
