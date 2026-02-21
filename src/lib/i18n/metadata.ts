import type { Metadata } from "next";
import { getCanonicalBaseUrl } from "@/config/branding";
import { LOCALE_DEFAULTS, type Locale, SUPPORTED_LOCALES } from "@/lib/i18n/config";

interface LocaleAlternatesOptions {
  path: string;
  canonicalLocale?: Locale;
}

export function buildLocaleAlternates({
  path,
  canonicalLocale = LOCALE_DEFAULTS.defaultLocale,
}: LocaleAlternatesOptions): Metadata["alternates"] {
  const languages: Record<string, string> = {};

  for (const locale of SUPPORTED_LOCALES) {
    languages[locale] = `${getCanonicalBaseUrl(locale)}${path}`;
  }
  languages["x-default"] = getCanonicalBaseUrl(LOCALE_DEFAULTS.defaultLocale);

  return {
    canonical: `${getCanonicalBaseUrl(canonicalLocale)}${path}`,
    languages,
  };
}
