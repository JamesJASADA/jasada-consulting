/** Site copy and links migrated from https://jasadallc.godaddysites.com */

export const SITE = {
  /** Canonical public origin (used for metadata, robots and sitemap). */
  url: "https://jasada.com",
  title: "JASADA, LLC ",
  heroHeading: "Experienced Consulting",
  heroSubheading: "Helping you design success!",
  /** Served from /public (source asset under static/). */
  emblemPath: "/WhtGldEmblem.jpg",
  /** Set `NEXT_PUBLIC_CONTACT_EMAIL` in Vercel to override the default. */
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@jasada.com",
} as const;

/** Emblem registration (New Mexico Secretary of State, Feb. 1989), per company history. */
export const EMBLEM_TRADEMARK_NOTICE =
  "The JASADA emblem is a registered trademark recorded with the State of New Mexico Secretary of State (1989).";

/** Screen reader / focal-image description including TM notice. */
export const EMBLEM_IMAGE_ALT =
  "JASADA emblem: registered trademark with the State of New Mexico Secretary of State (1989).";

/** Native tooltip on header/footer emblem marks (hover). */
export const EMBLEM_TITLE_TOOLTIP =
  "Registered trademark — State of New Mexico Secretary of State (1989).";

const HISTORY_P1 =
  "James A. Sanders and Diversified Associates (JASADA) was started in 1983 with the goal to deliver value to our customers. The long term goal is to make any JASADA venture the measurement by which other businesses measure their competition. Ventures have included wholesaling, software with a Jeopardy controller for Desert Shadows Elementary School in Arizona, Inventory control for Hazelwood Enterprises in New Mexico, and in January 1989, JASADA, Inc. was created to become an IBM Application Specialist Firm with their first customer being Futures for Children.";

const HISTORY_P2 =
  "As an IBM Application Specialist Firm, JASADA, Inc. did work for the New Mexico Horse Racing Commission. This package was sold to Washington State's Horse Racing Commission. JASADA, Inc. became an IBM Authorized Marketing Assistant with the contract and sale to Washington State.";

const HISTORY_P3 =
  "The JASADA logo represents a diversified approach with unified operating entities. JASADA Trucking, Inc. was the first member of the 2012 renewed direction of the original JASADA partnership followed by JASADA Venture Capital, LLC. The JASADA emblem was originally registered with the State of New Mexico's Secretary of State in February, 1989.";

/** Short preview shown before expanding (matches the original “show more” teaser style). */
export const HISTORY_TEASER = `${HISTORY_P1.slice(0, 268).trim()}…`;

/** Full history shown when expanded. */
export const HISTORY_FULL: readonly string[] = [HISTORY_P1, HISTORY_P2, HISTORY_P3];

/**
 * "Our expertise" copy. Every statement is drawn from the company history above
 * and the existing "Why us?" description; do not add credentials or claims here
 * that are not already supported by the published history.
 */
export const EXPERTISE_INTRO =
  "Since 1983, JASADA ventures have paired business consulting with practical technology, from custom software and inventory control to application packages built for businesses, schools and state agencies. Today we work with selected partners and clients to find the right skillset or tool and to create and refine a plan for success.";

export const EXPERTISE_AREAS: readonly string[] = [
  "Software and application development",
  "Inventory control and operations systems",
  "Strategic alliances and partner selection",
  "Planning and guidance for business success",
];
