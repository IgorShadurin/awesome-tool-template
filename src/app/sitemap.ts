import type { MetadataRoute } from "next";
import { SUPPORTED_LOCALES } from "@/lib/i18n/config";
import {
  ROUTE_CATALOG,
  type LocalizedRouteKey,
  ROUTE_META,
} from "@/lib/routing/route-catalog";
import { getCanonicalBaseUrl } from "@/config/branding";

function toSitePath(path: string): string {
  return path ? `/${path}` : "";
}

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date();
  const routeKeys = Object.keys(ROUTE_CATALOG) as Array<LocalizedRouteKey>;

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of SUPPORTED_LOCALES) {
    const baseUrl = getCanonicalBaseUrl(locale);

    for (const routeKey of routeKeys) {
      const route = ROUTE_CATALOG[routeKey];
      for (const slug of route.keys[locale]) {
        const path = toSitePath(slug);
        entries.push({
          url: `${baseUrl}${path}`,
          lastModified: currentDate,
          changeFrequency: routeKey === "home" ? "weekly" : ROUTE_META[routeKey].changeFrequency,
          priority: ROUTE_META[routeKey].defaultPriority,
        } as MetadataRoute.Sitemap[number]);
      }
    }
  }

  return entries.filter((entry, index, list) => list.findIndex((item) => item.url === entry.url) === index);
}
