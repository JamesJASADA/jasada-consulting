import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { YSS_NAV } from "@/lib/youth-sports-site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url },
    ...YSS_NAV.map((item) => ({ url: `${SITE.url}${item.href}` })),
  ];
}
