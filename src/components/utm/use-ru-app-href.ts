'use client'

import { UTM_COOKIE_NAME, getCanonicalBaseUrl, getCanonicalHost } from "@/config/branding";
import { useEffect, useState } from "react";

const RU_APP_BASE_URL = `${getCanonicalBaseUrl("ru")}/`;
const RU_DEFAULT_UTM_SOURCE = `${getCanonicalHost("ru")}-web`;
const RU_APP_DEFAULT_HREF = `${RU_APP_BASE_URL}?lang=ru&utm_source=${encodeURIComponent(RU_DEFAULT_UTM_SOURCE)}`;
const MAX_UTM_LENGTH = 200;

function normalizeUtmSource(value: string) {
  return value.trim().slice(0, MAX_UTM_LENGTH);
}

function getCookieValue(name: string) {
  const encodedName = `${encodeURIComponent(name)}=`;
  const parts = document.cookie.split(";");

  for (const rawPart of parts) {
    const part = rawPart.trim();
    if (part.startsWith(encodedName)) {
      return decodeURIComponent(part.slice(encodedName.length));
    }
  }

  return null;
}

function buildRuUtmSource(originalSource: string) {
  const normalized = normalizeUtmSource(originalSource);
  if (!normalized) return null;

  if (normalized.toLowerCase().startsWith("ru.")) {
    return normalized;
  }

  return `ru.${normalized}`;
}

function getIncomingUtmSource() {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get("utm_source");
  if (fromQuery) {
    return fromQuery;
  }

  return getCookieValue(UTM_COOKIE_NAME);
}

function buildRuAppHrefFromBrowser() {
  const url = new URL(RU_APP_BASE_URL);
  url.searchParams.set("lang", "ru");

  const incomingUtm = getIncomingUtmSource();
  if (!incomingUtm) {
    url.searchParams.set("utm_source", RU_DEFAULT_UTM_SOURCE);
    return url.toString();
  }

  const ruUtmSource = buildRuUtmSource(incomingUtm);
  if (ruUtmSource) {
    url.searchParams.set("utm_source", ruUtmSource);
  }

  return url.toString();
}

export function useRuAppHref() {
  const [href, setHref] = useState(RU_APP_DEFAULT_HREF);

  useEffect(() => {
    setHref(buildRuAppHrefFromBrowser());
  }, []);

  return href;
}
