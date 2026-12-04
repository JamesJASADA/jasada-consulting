import { SITE } from "@/lib/site";

/** Shared constants for the Youth Sports Site product pages. */
export const YSS = {
  name: "Youth Sports Site",
  operator: "JASADA, LLC",
  basePath: "/youth-sports-site",
  smsProgramName: "Youth Sports Site Text Alerts",
  /** Single public contact for inquiries, support, privacy, deletion and SMS help. */
  contactEmail: SITE.contactEmail,
  /** Date the current policy drafts were prepared; update when the owner approves publication. */
  lastUpdated: "December 3, 2026",
} as const;

export const YSS_PATHS = {
  overview: YSS.basePath,
  privacy: `${YSS.basePath}/privacy`,
  terms: `${YSS.basePath}/terms`,
  smsTerms: `${YSS.basePath}/sms-terms`,
  smsOptIn: `${YSS.basePath}/sms-opt-in`,
  support: `${YSS.basePath}/support`,
} as const;

/** Product navigation, footer links and sitemap all read from this list. */
export const YSS_NAV = [
  { href: YSS_PATHS.overview, label: "Overview" },
  { href: YSS_PATHS.privacy, label: "Privacy Policy" },
  { href: YSS_PATHS.terms, label: "Terms of Service" },
  { href: YSS_PATHS.smsTerms, label: "SMS Terms" },
  { href: YSS_PATHS.smsOptIn, label: "SMS Opt-In Demonstration" },
  { href: YSS_PATHS.support, label: "Support" },
] as const;

/**
 * Required verbatim by Twilio's toll-free verification guidelines whenever a
 * privacy policy discusses information sharing. Do not reword.
 */
export const SMS_NON_SHARING_CLAUSE =
  "All the above categories exclude text messaging originator opt-in data and consent; this information won’t be shared with any third parties.";
