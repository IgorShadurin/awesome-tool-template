import { DEFAULT_DOMAIN, LOCALE_COOKIE_NAME, getCanonicalBaseUrl } from "@/config/branding";
import { LOCALE_DEFAULTS, type Locale, getLocaleDefaultSubdomain, parseLocale } from "./config";

const localLocaleDefaults = LOCALE_DEFAULTS;

export { parseLocale };
export { LOCALE_COOKIE_NAME };
export type { Locale };

export const LOCALE_QUERY_PARAM = "lc";

export const LOCALE_DOMAINS_BY_LOCALE: Record<Locale, string> = Object.fromEntries(
  localLocaleDefaults.supported.map((locale) => {
    const subdomain = getLocaleDefaultSubdomain(locale);
    const domain = subdomain ? `${subdomain}.${DEFAULT_DOMAIN}` : DEFAULT_DOMAIN;
    return [locale, domain] as const;
  }),
) as Record<Locale, string>;

export const LOCALE_HOSTNAMES = new Set(Object.values(LOCALE_DOMAINS_BY_LOCALE));

export const EN_HOSTNAMES = new Set([DEFAULT_DOMAIN, `www.${DEFAULT_DOMAIN}`]);

export const LOCALE_PATH_PREFIXES = new Set(
  localLocaleDefaults.supported.map((locale) => `/${locale}`),
);

export const RU_LOCALIZED_PATHS = ["/", "/privacy", "/terms"] as const;
const RU_LOCALIZED_PATH_SET = new Set<string>(RU_LOCALIZED_PATHS);

export const RU_ENGLISH_PASSTHROUGH_PATHS = [] as const;

const RU_ENGLISH_PASSTHROUGH_PATH_SET = new Set<string>(RU_ENGLISH_PASSTHROUGH_PATHS);

function normalizeLocaleHost(hostname: string): string {
  return hostname.toLowerCase();
}

export function normalizePathname(pathname: string): string {
  if (!pathname) {
    return "/";
  }

  const trimmed = pathname.trim();
  if (trimmed === "" || trimmed === "/") {
    return "/";
  }

  return trimmed.endsWith("/") ? trimmed.slice(0, -1) : trimmed;
}

export function stripPort(host: string): string {
  return host.toLowerCase().replace(/:\\d+$/, "");
}

export function isPreviewOrLocalHost(host: string): boolean {
  const normalized = normalizeLocaleHost(stripPort(host));
  return (
    normalized === "localhost" ||
    normalized.endsWith(".localhost") ||
    normalized.endsWith(".vercel.app") ||
    normalized.endsWith(".vercel-internal.com")
  );
}

export function detectLocaleFromHost(host: string): Locale | null {
  const hostname = normalizeLocaleHost(stripPort(host));

  for (const [locale, domain] of Object.entries(LOCALE_DOMAINS_BY_LOCALE)) {
    if (domain === hostname) {
      return locale as Locale;
    }
  }

  if (EN_HOSTNAMES.has(hostname)) {
    return localLocaleDefaults.defaultLocale;
  }

  return null;
}

export function getLocaleDomain(locale: Locale): string {
  return LOCALE_DOMAINS_BY_LOCALE[locale] ?? DEFAULT_DOMAIN;
}

export function getLocalePrefix(pathname: string): Locale | null {
  const normalized = normalizePathname(pathname);
  const firstSegment = normalized.slice(1).split("/")[0];
  return parseLocale(firstSegment);
}

export function isLocalePrefixedPath(pathname: string, locale: Locale): boolean {
  const normalized = normalizePathname(pathname);
  return normalized === `/${locale}` || normalized.startsWith(`/${locale}/`);
}

export function stripLocalePrefix(pathname: string): string {
  const normalized = normalizePathname(pathname);
  const locale = getLocalePrefix(normalized);
  if (!locale) {
    return normalized;
  }

  const normalizedLocalePrefix = `/${locale}`;
  if (normalized === normalizedLocalePrefix) {
    return "/";
  }

  return normalizePathname(normalized.slice(normalizedLocalePrefix.length));
}

export function toLocaleInternalPath(pathname: string, locale: Locale): string {
  const normalized = normalizePathname(pathname);
  if (locale === localLocaleDefaults.defaultLocale) {
    return normalized === "/" ? "/" : normalized;
  }

  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export function toAbsoluteLocaleUrl(locale: Locale, pathname: string): string {
  const normalized = normalizePathname(pathname);
  return `${getCanonicalBaseUrl(locale)}${normalized}`;
}

export function isRuLocalizedPath(pathname: string): boolean {
  const normalized = normalizePathname(pathname);
  return RU_LOCALIZED_PATH_SET.has(normalized);
}

export function isRuEnglishPassthroughPath(pathname: string): boolean {
  const normalized = normalizePathname(pathname);
  return RU_ENGLISH_PASSTHROUGH_PATH_SET.has(normalized);
}

export function isRuServedPath(pathname: string): boolean {
  return isRuLocalizedPath(pathname) || isRuEnglishPassthroughPath(pathname);
}

export function toRuInternalPath(pathname: string): string {
  return toLocaleInternalPath(pathname, "ru");
}

export function stripRuPrefix(pathname: string): string {
  const normalized = normalizePathname(pathname);
  if (!isLocalePrefixedPath(normalized, "ru")) {
    return normalized;
  }
  return stripLocalePrefix(normalized);
}

export function shouldBypassMiddleware(pathname: string): boolean {
  const normalized = normalizePathname(pathname);

  if (
    normalized.startsWith("/_next") ||
    normalized.startsWith("/api") ||
    normalized.startsWith("/icons") ||
    normalized.startsWith("/source-icons")
  ) {
    return true;
  }

  return /\.[^/]+$/.test(normalized);
}
