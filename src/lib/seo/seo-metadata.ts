import type { Metadata } from "next";
import {
  getPrimaryLocaleRouteSlug,
  type LocalizedRouteKey,
  ROUTE_META,
} from "@/lib/routing/route-catalog";
import { LOCALE_DEFAULTS, type Locale, SUPPORTED_LOCALES } from "@/lib/i18n/config";
import { PROJECT_NAME, getCanonicalBaseUrl } from "@/config/branding";

export interface RouteSeoMetadataDefaults {
  title: string;
  description: string;
  keywords: string[];
}

interface MetadataRouteEntry {
  titleTemplate: string;
  descriptionTemplate: string;
  keywords: string[];
}

const ROUTE_SEO_COPY: Record<LocalizedRouteKey, MetadataRouteEntry> = {
  home: {
    titleTemplate: "{{appName}}",
    descriptionTemplate:
      "{{appName}} is a reusable landing template for web tools with multilingual routes, conversion-focused modules, and SEO-ready metadata.",
    keywords: ["landing template", "multilingual landing", "template app", "i18n route template", "launch-ready web page"],
  },
  about: {
    titleTemplate: "About {{appName}}",
    descriptionTemplate: "Learn how {{appName}} streamlines route-based landing pages, team workflows, and multilingual content delivery.",
    keywords: ["about", "{{appName}}", "landing template", "modular pages", "multilingual website"],
  },
  contact: {
    titleTemplate: "Contact {{appName}}",
    descriptionTemplate: "Contact {{appName}} for template support, localization guidance, and launch assistance.",
    keywords: ["contact", "{{appName}}", "template support", "launch help", "localization guidance"],
  },
  privacy: {
    titleTemplate: "Privacy Policy | {{appName}}",
    descriptionTemplate:
      "Read the {{appName}} privacy policy and data handling practices for multilingual template operations.",
    keywords: ["privacy policy", "{{appName}}", "data processing", "user privacy", "template platform"],
  },
  terms: {
    titleTemplate: "Terms of Service | {{appName}}",
    descriptionTemplate: "Read the terms for using {{appName}}, a landing template system for web tools and multilingual product pages.",
    keywords: ["terms of service", "{{appName}}", "user agreement", "template platform terms", "service conditions"],
  },
  hello: {
    titleTemplate: "Hello | {{appName}}",
    descriptionTemplate:
      "Sample template route for localized route-key behavior and per-locale component mapping.",
    keywords: ["template app route", "{{appName}}", "localized routing"],
  },
};

function interpolateLocaleCopy(template: string, appName: string) {
  return template.replace("{{appName}}", appName);
}

export interface RouteSeoAlternatesOptions {
  routeKey: LocalizedRouteKey;
  locale?: Locale;
}

export function buildRouteAlternates({ routeKey, locale = LOCALE_DEFAULTS.defaultLocale }: RouteSeoAlternatesOptions): Metadata["alternates"] {
  const canonicalLocale = LOCALE_DEFAULTS.supported.includes(locale) ? locale : LOCALE_DEFAULTS.defaultLocale;
  const languages: Record<string, string> = {};

  for (const supportedLocale of SUPPORTED_LOCALES) {
    const localeSlug = getPrimaryLocaleRouteSlug(supportedLocale, routeKey);
    const localePath = localeSlug ? `/${localeSlug}` : "";
    languages[supportedLocale] = `${getCanonicalBaseUrl(supportedLocale)}${localePath}`;
  }
  languages["x-default"] = getCanonicalBaseUrl(LOCALE_DEFAULTS.defaultLocale);

  return {
    canonical: `${getCanonicalBaseUrl(canonicalLocale)}${getPrimaryLocaleRouteSlug(canonicalLocale, routeKey) ? `/${getPrimaryLocaleRouteSlug(canonicalLocale, routeKey)}` : ""}`,
    languages,
  };
}

export function getRouteSeoDefaults(routeKey: LocalizedRouteKey, _locale: Locale = LOCALE_DEFAULTS.defaultLocale): RouteSeoMetadataDefaults & {
  priority: number;
  changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
} {
  const routeCopy = ROUTE_SEO_COPY[routeKey];
  return {
    title: interpolateLocaleCopy(routeCopy.titleTemplate, PROJECT_NAME),
    description: interpolateLocaleCopy(routeCopy.descriptionTemplate, PROJECT_NAME),
    keywords: routeCopy.keywords.map((keyword) => keyword.replace("{{appName}}", PROJECT_NAME)),
    priority: ROUTE_META[routeKey].defaultPriority,
    changeFrequency: ROUTE_META[routeKey].changeFrequency,
  };
}
