/**
 * Homepage copy.
 *
 * Source rules:
 * - History text comes from the original JASADA corporate history. Spelling and
 *   punctuation are corrected; dates, names and facts are unchanged.
 * - "Why JASADA?" is the original "Why Us?" text, sentence for sentence.
 * - Capabilities restate what the history and existing site already support.
 *   Do not add credentials, certifications, partners, customer counts,
 *   testimonials or service capabilities that are not supported there.
 * - IBM relationships are historical and must never read as current.
 */

import { YSS } from "@/lib/youth-sports-site";

/* ——— Hero ——— */

export const HERO = {
  eyebrow: "JASADA · Established 1983",
  heading: "Experience. Innovation. Delivering value.",
  lead: "JASADA, LLC has paired business consulting with practical technology since 1983. Helping you design success!",
  facts: [
    { label: "Established", value: "1983" },
    { label: "Focus", value: "Business consulting and technology" },
    { label: "Product", value: YSS.name },
  ],
} as const;

/* ——— Capabilities ——— */

export const CAPABILITIES_INTRO =
  "Since 1983, JASADA ventures have paired business consulting with practical technology, from custom software and inventory control to application packages built for businesses, schools and state agencies. Today we work with selected partners and clients to find the right skillset or tool and to create and refine a plan for success.";

export const CAPABILITIES = [
  {
    id: "consulting",
    title: "Business consulting",
    text: "Planning and guidance for business success. We take the time to understand where you want to go, then create and refine a plan to get there.",
  },
  {
    id: "technology",
    title: "Technology solutions",
    text: "Software and application development, inventory control and operations systems: practical technology built for businesses, schools and state agencies.",
  },
  {
    id: "alliances",
    title: "Strategic alliances",
    text: "Strategic alliances and partner selection: finding the right partner, skillset or tool for the job.",
  },
] as const;

/* ——— Products ——— */

/** Add future JASADA products here; the products section renders each entry. */
export const PRODUCTS = [
  {
    id: "youth-sports-site",
    name: YSS.name,
    label: "JASADA product",
    description: `${YSS.name} is a JASADA platform designed to help independent youth sports organizations manage their websites, teams, rosters, schedules, documents and member communications.`,
    href: YSS.basePath,
    cta: `Learn about ${YSS.name}`,
  },
] as const;

/* ——— History ——— */

/** Visible introduction. Not repeated inside the expandable history. */
export const HISTORY_LEAD =
  "James A. Sanders and Diversified Associates (JASADA) was started in 1983 with the goal to deliver value to our customers. The long-term goal is to make any JASADA venture the measurement by which other businesses measure their competition.";

/** The rest of the narrative, shown on expand; it continues from HISTORY_LEAD. */
export const HISTORY_CONTINUED: readonly string[] = [
  "The JASADA trade name was first used on September 2, 1983, and was registered with the Arizona Secretary of State on September 20, 1983. The Arizona Certificate of Trade Name was issued on September 23, 1983, under trade name registration number 49709. This is a historical record of the 1983 Arizona trade name registration.",
  "Ventures have included wholesaling, software with a Jeopardy controller for Desert Shadows Elementary School in Arizona, inventory control for Hazelwood Enterprises in New Mexico, and, in January 1989, JASADA, Inc. was created to become an IBM Application Specialist Firm with its first customer being Futures for Children.",
  "Historically, as an IBM Application Specialist Firm, JASADA, Inc. did work for the New Mexico Horse Racing Commission. This package was sold to Washington State's Horse Racing Commission. JASADA, Inc. became an IBM Authorized Marketing Assistant with the contract and sale to Washington State. These IBM relationships are part of JASADA, Inc.'s history and do not represent current IBM authorizations.",
  "The JASADA logo represents a diversified approach with unified operating entities. The emblem consists of five three-dimensional figures. JASADA Trucking, Inc. was the first member of the 2012 renewed direction of the original JASADA partnership, followed by JASADA Venture Capital, LLC. JASADA Trucking, Inc. was later sold, and JASADA Venture Capital, LLC was later shut down. The JASADA emblem was originally registered with the State of New Mexico's Secretary of State in February 1989. This New Mexico emblem registration is separate from the 1983 Arizona trade name registration.",
];

export type TimelineEntry = {
  when: string;
  title: string;
  text: string;
};

/**
 * Milestones, written in the past tense. Entries without a stated year use a
 * descriptive label instead of a date, because the original history does not
 * give one. Registrations are stated as historical records only.
 */
export const TIMELINE: readonly TimelineEntry[] = [
  {
    when: "1983",
    title: "JASADA is founded",
    text: "James A. Sanders and Diversified Associates, the original JASADA partnership, was established. The JASADA trade name was first used on September 2, 1983, registered with the Arizona Secretary of State on September 20, 1983, and documented by a Certificate of Trade Name issued on September 23, 1983 (registration number 49709).",
  },
  {
    when: "Early ventures",
    title: "Business and software ventures",
    text: "Wholesaling, software with a Jeopardy controller for Desert Shadows Elementary School in Arizona, and inventory control for Hazelwood Enterprises in New Mexico.",
  },
  {
    when: "January 1989",
    title: "JASADA, Inc. is created",
    text: "JASADA, Inc. was created to become an IBM Application Specialist Firm. Its first customer was Futures for Children.",
  },
  {
    when: "February 1989",
    title: "Emblem registered",
    text: "The JASADA emblem, which consists of five three-dimensional figures and represents a diversified approach with unified operating entities, was registered with the State of New Mexico's Secretary of State. This is separate from the 1983 Arizona trade name registration.",
  },
  {
    when: "IBM-era projects",
    title: "Racing commission work",
    text: "JASADA, Inc. did work for the New Mexico Horse Racing Commission. The package was sold to Washington State's Horse Racing Commission, and JASADA, Inc. became an IBM Authorized Marketing Assistant.",
  },
  {
    when: "2012",
    title: "A renewed direction",
    text: "JASADA Trucking, Inc. was the first member of the renewed direction of the original JASADA partnership, followed by JASADA Venture Capital, LLC. JASADA Trucking, Inc. was later sold, and JASADA Venture Capital, LLC was later shut down.",
  },
  {
    when: "Today",
    title: "JASADA, LLC",
    text: `Business consulting and technology guidance for selected partners and clients, and the ${YSS.name} platform.`,
  },
];

export const TIMELINE_NOTE =
  "The registrations and business relationships described above are historical records. Historical IBM relationships do not represent current IBM authorizations.";

/* ——— Why JASADA? ——— */

/**
 * The original "Why Us?" text, split by sentence. The contact sentence ends
 * with a link to the contact section, so it is rendered separately.
 */
export const WHY_POINTS = [
  {
    id: "selective",
    title: "Selective by design",
    text: "Business partners are key—that's why when it comes to partner and client selection, we're choosy.",
  },
  {
    id: "guidance",
    title: "Time and guidance",
    text: "We want to give each of you the time and guidance you deserve.",
  },
  {
    id: "fit",
    title: "The right fit",
    text: "Whether you're seeking a strategic alliance with the right partner or a special skillset or tool,",
    linkText: "contact us today",
    textAfter: ".",
  },
  {
    id: "plan",
    title: "A plan for success",
    text: "Together we'll create and refine your plan for success.",
  },
] as const;

export const WHY_CLOSING = "We didn't get there alone. And neither will you.";

/* ——— Contact ——— */

export const CONTACT = {
  heading: "Let's work together",
  text: "Ready to talk? Send us a message and we'll follow up on next steps.",
} as const;

/* ——— Navigation ——— */

/** Primary navigation, shared by the header and footer. */
export const HOME_NAV = [
  { href: "/#capabilities", label: "Capabilities" },
  { href: "/#products", label: "Products" },
  { href: "/#history", label: "History" },
  { href: "/#why-jasada", label: "Why JASADA?" },
  { href: "/#contact", label: "Contact" },
] as const;
