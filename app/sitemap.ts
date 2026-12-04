import type { MetadataRoute } from "next";
import { POLICY_LAST_UPDATED_ISO } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { YSS_NAV, YSS_PATHS } from "@/lib/youth-sports-site";

/**
 * lastModified is set only where the site itself states a reliable date: the
 * privacy policy, terms and SMS terms show "Last updated" (lib/youth-sports-site.ts).
 * Other pages have no such date, so none is claimed for them.
 */
const DATED_PATHS: ReadonlySet<string> = new Set([
  YSS_PATHS.privacy,
  YSS_PATHS.terms,
  YSS_PATHS.smsTerms,
]);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url },
    ...YSS_NAV.map((item) => ({
      url: `${SITE.url}${item.href}`,
      ...(DATED_PATHS.has(item.href)
        ? { lastModified: POLICY_LAST_UPDATED_ISO }
        : {}),
    })),
  ];
}
