import { NextRequest, NextResponse } from "next/server";
import {
  LOCALE_COOKIE_NAME,
  LOCALE_QUERY_PARAM,
  detectLocaleFromHost,
  isRuEnglishPassthroughPath,
  isPreviewOrLocalHost,
  isRuLocalizedPath,
  parseLocale,
  getLocalePrefix,
  stripLocalePrefix,
  toLocaleInternalPath,
  shouldBypassMiddleware,
} from "./src/lib/i18n/routing";
import { LOCALE_DEFAULTS } from "./src/lib/i18n/config";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (shouldBypassMiddleware(pathname)) {
    return NextResponse.next();
  }

  const hostHeader = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
  const localeFromHost = detectLocaleFromHost(hostHeader);
  const allowLocaleCookie = localeFromHost === null && isPreviewOrLocalHost(hostHeader);
  const explicitLocale = getLocalePrefix(pathname);

  const queryLocale = parseLocale(request.nextUrl.searchParams.get(LOCALE_QUERY_PARAM));
  if (queryLocale) {
    const redirectUrl = request.nextUrl.clone();
    const normalizedQueryPath = pathname === "/" ? "" : stripLocalePrefix(pathname);
    redirectUrl.pathname = toLocaleInternalPath(normalizedQueryPath, queryLocale);
    redirectUrl.searchParams.delete(LOCALE_QUERY_PARAM);

    const response = NextResponse.redirect(redirectUrl);
    if (allowLocaleCookie) {
      if (queryLocale === LOCALE_DEFAULTS.defaultLocale) {
        response.cookies.delete(LOCALE_COOKIE_NAME);
      } else {
        response.cookies.set(LOCALE_COOKIE_NAME, queryLocale, {
          path: "/",
          maxAge: 60 * 60 * 24 * 30,
          sameSite: "lax",
        });
      }
    }

    return response;
  }

  const externalPath = explicitLocale ? stripLocalePrefix(pathname) : pathname;
  const hasLocalePrefix = explicitLocale !== null;

  if (hasLocalePrefix && explicitLocale === "ru" && externalPath !== pathname) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = externalPath;
    const response = NextResponse.redirect(redirectUrl);
    if (allowLocaleCookie && (pathname === "/ru" || pathname.startsWith("/ru/"))) {
      response.cookies.set(LOCALE_COOKIE_NAME, "ru", {
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
        sameSite: "lax",
      });
    }
    return response;
  }

  if (localeFromHost === "ru") {
    const localizedPath = externalPath;
    if (isRuEnglishPassthroughPath(externalPath)) {
      return NextResponse.next();
    }

    if (!isRuLocalizedPath(localizedPath)) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = toLocaleInternalPath("", "ru");
      return NextResponse.redirect(redirectUrl);
    }

    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = toLocaleInternalPath(localizedPath, "ru");
    return NextResponse.rewrite(rewriteUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
