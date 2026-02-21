import { notFound } from "next/navigation";
import { parseLocale, LOCALE_DEFAULTS } from "@/lib/i18n/config";
import type { Metadata } from "next";
import { getRouteSeoDefaults, buildRouteAlternates } from "@/lib/seo/seo-metadata";
import { resolveRouteHandler } from "@/lib/routing/route-catalog";

type LocalePageParams = {
  locale: string;
  slug?: string[];
};

export async function generateMetadata({
  params,
}: {
  params: Promise<LocalePageParams>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const targetLocale = parseLocale(resolvedParams.locale) ?? LOCALE_DEFAULTS.defaultLocale;
  const normalizedSlug = resolvedParams.slug ?? [];
  const resolved = resolveRouteHandler(targetLocale, normalizedSlug);
  const routeKey = resolved.key ?? "home";
  const routeMetadataDefaults = getRouteSeoDefaults(routeKey, targetLocale);

  return {
    title: routeMetadataDefaults.title,
    description: routeMetadataDefaults.description,
    keywords: routeMetadataDefaults.keywords,
    alternates: buildRouteAlternates({ routeKey, locale: targetLocale }),
    robots: {
      index: routeMetadataDefaults.changeFrequency !== "never",
      follow: true,
    },
  };
}

export default async function LocalizedSlugPage({
  params,
}: {
  params: Promise<LocalePageParams>;
}) {
  const resolvedParams = await params;
  const targetLocale = parseLocale(resolvedParams.locale) ?? LOCALE_DEFAULTS.defaultLocale;
  const normalizedSlug = resolvedParams.slug ?? [];
  const resolved = resolveRouteHandler(targetLocale, normalizedSlug);

  const RouteComponent = resolved.Component;
  if (!RouteComponent || resolved.key === null) {
    notFound();
  }

  return <RouteComponent locale={targetLocale} />;
}
