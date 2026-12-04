/** Site copy and links migrated from https://jasadallc.godaddysites.com */

export const SITE = {
  /** Canonical public origin (used for metadata, robots and sitemap). */
  url: "https://jasada.com",
  title: "JASADA, LLC ",
  /** Served from /public (source asset under static/). */
  emblemPath: "/WhtGldEmblem.jpg",
  /** Gold emblem on a transparent background, for light sections (resized from static/JASADAEmblem1kx1k72p.png). */
  goldEmblemPath: "/JasadaGoldEmblem.png",
  /** Set `NEXT_PUBLIC_CONTACT_EMAIL` in Vercel to override the default. */
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@jasada.com",
} as const;

/** Emblem registration (New Mexico Secretary of State, February 1989), stated as a historical fact. */
export const EMBLEM_TRADEMARK_NOTICE =
  "The JASADA emblem was registered with the State of New Mexico Secretary of State in February 1989.";

/** Screen reader / focal-image description including TM notice. */
export const EMBLEM_IMAGE_ALT =
  "JASADA emblem, registered with the State of New Mexico Secretary of State in February 1989.";

/** Native tooltip on header/footer emblem marks (hover). */
export const EMBLEM_TITLE_TOOLTIP =
  "Registered with the State of New Mexico Secretary of State, February 1989.";
