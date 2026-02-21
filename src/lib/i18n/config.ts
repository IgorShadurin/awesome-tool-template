export interface LocaleDescriptor {
  code: string;
  displayName: string;
  region: string;
  dir: "ltr" | "rtl";
  latinScript: boolean;
  subdomain?: string;
}

export const LOCALE_REGISTRY = [
  {
    code: "en",
    displayName: "English",
    region: "US",
    dir: "ltr",
    latinScript: true,
    subdomain: "",
  },
  {
    code: "es",
    displayName: "Español",
    region: "ES",
    dir: "ltr",
    latinScript: true,
  },
  {
    code: "pt",
    displayName: "Português",
    region: "BR",
    dir: "ltr",
    latinScript: true,
  },
  {
    code: "fr",
    displayName: "Français",
    region: "FR",
    dir: "ltr",
    latinScript: true,
  },
  {
    code: "de",
    displayName: "Deutsch",
    region: "DE",
    dir: "ltr",
    latinScript: true,
  },
  {
    code: "it",
    displayName: "Italiano",
    region: "IT",
    dir: "ltr",
    latinScript: true,
  },
  {
    code: "tr",
    displayName: "Türkçe",
    region: "TR",
    dir: "ltr",
    latinScript: true,
  },
  {
    code: "pl",
    displayName: "Polski",
    region: "PL",
    dir: "ltr",
    latinScript: true,
  },
  {
    code: "vi",
    displayName: "Tiếng Việt",
    region: "VN",
    dir: "ltr",
    latinScript: true,
  },
  {
    code: "ru",
    displayName: "Русский",
    region: "RU",
    dir: "ltr",
    latinScript: false,
    subdomain: "ru",
  },
] as const satisfies readonly LocaleDescriptor[];

export type Locale = (typeof LOCALE_REGISTRY)[number]["code"];

const localeSet = new Set<Locale>(LOCALE_REGISTRY.map((entry) => entry.code));

export const SUPPORTED_LOCALES = LOCALE_REGISTRY.map((entry) => entry.code) as readonly Locale[];

export const LOCALE_MAP = Object.fromEntries(
  LOCALE_REGISTRY.map((entry) => [entry.code, entry])
) as Record<Locale, (typeof LOCALE_REGISTRY)[number]>;

function normalizeLocale(value: string | undefined): string {
  return (value ?? "").trim().toLowerCase();
}

export function parseLocale(value: string | null | undefined): Locale | null {
  if (!value) {
    return null;
  }

  const normalized = normalizeLocale(value);
  return localeSet.has(normalized as Locale) ? (normalized as Locale) : null;
}

export function isLocaleScriptPolicyCompliant(value: string | null | undefined): boolean {
  const locale = parseLocale(value);
  if (!locale) {
    return false;
  }

  const descriptor = LOCALE_MAP[locale];
  return descriptor.latinScript || locale === "ru";
}

export const LOCALE_DEFAULTS = {
  supported: SUPPORTED_LOCALES,
  defaultLocale: (() => {
    const configured = normalizeLocale(process.env.NEXT_PUBLIC_DEFAULT_LOCALE);
    if (parseLocale(configured)) {
      return configured as Locale;
    }
    return "en" as Locale;
  })(),
  subdomainMap: LOCALE_REGISTRY.reduce<Record<string, string>>((acc, locale) => {
    if ("subdomain" in locale && locale.subdomain) {
      acc[locale.code] = locale.subdomain;
    }
    return acc;
  }, {}),
  // Script policy rationale:
  // all locales in the starter set intentionally use latin-script names,
  // with Russian (`ru`) as the single explicit non-latin exception.
  scriptPolicy: LOCALE_REGISTRY.every((item) => item.latinScript || item.code === "ru"),
  get descriptorMap() {
    return LOCALE_MAP;
  },
} as const;

export function getLocaleDefaultSubdomain(locale: string | undefined): string {
  const normalized = normalizeLocale(locale);
  if (!normalized || !parseLocale(normalized)) {
    return "";
  }

  return LOCALE_DEFAULTS.subdomainMap[normalized] || "";
}

export function getLocaleDescriptor(locale: Locale) {
  return LOCALE_MAP[locale];
}

export function isLatinLocale(locale: Locale): boolean {
  return LOCALE_MAP[locale].latinScript;
}
