"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  LOCALE_COOKIE_NAME,
  LOCALE_QUERY_PARAM,
  isPreviewOrLocalHost,
  normalizePathname,
  stripLocalePrefix,
  toLocaleInternalPath,
  getLocalePrefix,
  parseLocale,
} from "@/lib/i18n/routing";
import { LOCALE_DEFAULTS } from "@/lib/i18n/config";

function readCookie(name: string): string | null {
  const match = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${name}=`));

  if (!match) {
    return null;
  }

  return decodeURIComponent(match.split("=")[1] ?? "");
}

export function LocaleDevBridge() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const hostname = window.location.hostname;
    if (!isPreviewOrLocalHost(hostname)) {
      return;
    }

    const normalizedPath = normalizePathname(pathname ?? "/");
    const params = new URLSearchParams(searchParams?.toString() ?? "");
    const pathLocale = getLocalePrefix(normalizedPath);

    const queryLocale = parseLocale(params.get(LOCALE_QUERY_PARAM));
    if (queryLocale === LOCALE_DEFAULTS.defaultLocale) {
      document.cookie = `${LOCALE_COOKIE_NAME}=; path=/; max-age=0; samesite=lax`;
    } else if (queryLocale) {
      document.cookie = `${LOCALE_COOKIE_NAME}=${queryLocale}; path=/; max-age=2592000; samesite=lax`;
    }
    params.delete(LOCALE_QUERY_PARAM);

    const cookieLocale = parseLocale(readCookie(LOCALE_COOKIE_NAME));
    const effectiveLocale = queryLocale ?? pathLocale ?? cookieLocale;
    if (!effectiveLocale) {
      return;
    }

    const pathWithoutLocale = stripLocalePrefix(normalizedPath);
    const targetPath = toLocaleInternalPath(pathWithoutLocale, effectiveLocale);

    const targetQuery = params.toString();
    const targetUrl = `${targetPath}${targetQuery ? `?${targetQuery}` : ""}`;
    const currentUrl = `${window.location.pathname}${window.location.search}`;

    if (targetUrl !== currentUrl) {
      router.replace(targetUrl);
    }
  }, [pathname, router, searchParams]);

  return null;
}
