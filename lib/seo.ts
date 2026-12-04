import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { YSS, YSS_PATHS } from "@/lib/youth-sports-site";

/** Public brand name used in titles, social metadata and structured data. */
export const SITE_NAME = "JASADA, LLC";

export const HOME_TITLE =
  "JASADA, LLC | Business Consulting and Technology Since 1983";
export const HOME_DESCRIPTION =
  "JASADA, LLC provides business consulting and technology guidance, working with selected partners and clients since 1983. Home of the Youth Sports Site platform.";

/** Matches the visible "Today" milestone on the homepage. */
export const ORG_DESCRIPTION =
  "Business consulting and technology guidance for selected partners and clients.";

export const YSS_TITLE = "Youth Sports Site | Youth Sports Management Software";
export const YSS_DESCRIPTION =
  "A JASADA platform designed to help independent youth sports organizations manage websites, teams, rosters, schedules, documents and member communications.";

/** Share image (app/opengraph-image.png and app/twitter-image.png, 1200x630). */
const SHARE_IMAGE_ALT =
  "JASADA, LLC emblem on a black background with the text JASADA, LLC, business consulting and technology, established 1983.";

type PageMetaInput = {
  /** Page title. Rendered as "<title> | JASADA, LLC" unless `absoluteTitle` is true. */
  title: string;
  description: string;
  /** Route path, e.g. "/youth-sports-site". Used for the canonical and og:url. */
  path: string;
  /** Use the title exactly as given, without the site-name suffix. */
  absoluteTitle?: boolean;
};

/**
 * Title, description, canonical, Open Graph and Twitter metadata for a page.
 *
 * Next.js shallowly merges metadata, so a page that sets `openGraph` replaces the
 * whole object from its parent. Every page therefore sets the full set here.
 * Pages that set `openGraph` do not inherit the root image files, so the share image
 * is listed explicitly here (the homepage also gets the hashed file-convention URL).
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: SHARE_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: "/twitter-image.png", alt: SHARE_IMAGE_ALT }],
    },
  };
}

/** ISO date (YYYY-MM-DD) of the "Last updated" date shown on the policy pages. */
export const POLICY_LAST_UPDATED_ISO = new Date(`${YSS.lastUpdated} UTC`)
  .toISOString()
  .slice(0, 10);

/** Organization data: only facts that are visible on the site. No sameAs (no official profiles), no address or phone. */
export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE_NAME,
  url: SITE.url,
  logo: `${SITE.url}${SITE.goldEmblemPath}`,
  description: ORG_DESCRIPTION,
  email: SITE.contactEmail,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: SITE.contactEmail,
  },
} as const;

/** BreadcrumbList that mirrors the visible breadcrumb in ProductPage. */
export function productBreadcrumbJsonLd(current: string, currentLabel: string) {
  const crumbs: { name: string; path: string }[] = [
    { name: SITE_NAME, path: "/" },
    { name: YSS.name, path: YSS_PATHS.overview },
  ];
  if (current !== YSS_PATHS.overview) {
    crumbs.push({ name: currentLabel, path: current });
  }
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.path === "/" ? SITE.url : `${SITE.url}${c.path}`,
    })),
  };
}
