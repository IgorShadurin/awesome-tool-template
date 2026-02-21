import { LOCALE_DEFAULTS } from "@/lib/i18n/config";

const normalizeDomain = (value: string | undefined, fallback: string) => {
  const sanitized = (value ?? fallback).trim();
  if (!sanitized) {
    return fallback;
  }

  return sanitized
    .replace(/^https?:\/\//, "")
    .replace(/\/.*/, "")
    .replace(/:\d+$/, "")
    .toLowerCase();
};

const normalizeEmail = (value: string | undefined, fallback: string) => {
  const trimmed = value?.trim() ?? "";
  return trimmed || fallback;
};

const normalizeText = (value: string | undefined, fallback: string) => {
  const trimmed = value?.trim() ?? "";
  return trimmed || fallback;
};

export const PROJECT_NAME =
  process.env.NEXT_PUBLIC_PROJECT_NAME?.trim() || "Template App";
export const PROJECT_SLUG = process.env.NEXT_PUBLIC_PROJECT_SLUG?.trim() || "template-app";
export const DEFAULT_DOMAIN = normalizeDomain(process.env.NEXT_PUBLIC_DEFAULT_DOMAIN, "template-app.local");
export const DEFAULT_LOCALE = LOCALE_DEFAULTS.defaultLocale;
export const CONTACT_EMAIL = normalizeEmail(process.env.NEXT_PUBLIC_CONTACT_EMAIL, "contact@example.com");
export const SUPPORT_EMAIL = normalizeEmail(process.env.NEXT_PUBLIC_SUPPORT_EMAIL, CONTACT_EMAIL);
export const SUPPORT_PHONE = normalizeEmail(process.env.NEXT_PUBLIC_SUPPORT_PHONE, "");

export const PROJECT_CONTACTS = {
  contactEmail: CONTACT_EMAIL,
  supportEmail: SUPPORT_EMAIL,
  supportPhone: SUPPORT_PHONE || null,
} as const;
export const IOS_APP_DOWNLOAD_URL = normalizeText(
  process.env.NEXT_PUBLIC_IOS_APP_DOWNLOAD_URL,
  "https://apps.apple.com/",
);
export const PROJECT_COOKIE_PREFIX = normalizeText(process.env.NEXT_PUBLIC_PROJECT_COOKIE_PREFIX, "template-app");
export const UTM_COOKIE_NAME = `${PROJECT_COOKIE_PREFIX}_utm_source`;
export const LOCALE_COOKIE_NAME = `${PROJECT_COOKIE_PREFIX}_locale`;

export const ANALYTICS = {
  gaTrackingId: process.env.NEXT_PUBLIC_GA_TRACKING_ID?.trim() || "G-PLACEHOLDER",
  yandexId: process.env.NEXT_PUBLIC_YANDEX_ID?.trim() || "000000000",
  twitterHandle: normalizeText(process.env.NEXT_PUBLIC_TWITTER_HANDLE, `@${PROJECT_NAME.replace(/\s+/g, "").toLowerCase()}`),
};

export const SOCIAL_LINKS = {
  x: process.env.NEXT_PUBLIC_SOCIAL_X?.trim() || "https://x.com/",
  linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN?.trim() || "https://www.linkedin.com/company/",
  telegram: process.env.NEXT_PUBLIC_SOCIAL_TELEGRAM?.trim() || "https://t.me/",
};

export const DEFAULT_OG_IMAGE_PATH = "/templateapp-og-image.png";

const normalizeLocale = (locale: string | undefined): string =>
  (locale ?? DEFAULT_LOCALE).toLowerCase();

export function getCanonicalBaseUrl(locale?: string): string {
  const normalizedLocale = normalizeLocale(locale);
  const subdomain = LOCALE_DEFAULTS.subdomainMap[normalizedLocale as keyof typeof LOCALE_DEFAULTS.subdomainMap];
  const host = subdomain ? `${subdomain}.${DEFAULT_DOMAIN}` : DEFAULT_DOMAIN;
  return `https://${host}`;
}

export function getCanonicalHost(locale?: string): string {
  return getCanonicalBaseUrl(locale).replace(/^https?:\/\//, "");
}

export function getCanonicalImageUrl(pathname: string): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${getCanonicalBaseUrl()}${normalized}`;
}

export function getCanonicalOgImageUrl(): string {
  return getCanonicalImageUrl(DEFAULT_OG_IMAGE_PATH);
}

export function getProjectSocialLinks() {
  return SOCIAL_LINKS;
}
