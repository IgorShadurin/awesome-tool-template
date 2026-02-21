'use client'

import { UTM_COOKIE_NAME, getCanonicalHost } from "@/config/branding";
import { useEffect } from "react";

const MAX_UTM_LENGTH = 200;
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

function normalizeUtmSource(value: string) {
  return value.trim().slice(0, MAX_UTM_LENGTH);
}

function storeUtmSource(value: string) {
  const normalized = normalizeUtmSource(value);
  if (!normalized) return;

  const cookieDomain = getCanonicalHost();

  try {
    document.cookie = `${UTM_COOKIE_NAME}=${encodeURIComponent(normalized)}; path=/; domain=${cookieDomain}; max-age=${COOKIE_MAX_AGE_SECONDS}; samesite=lax`;
  } catch {}
}

export function UtmSourceTracker() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("utm_source");
    if (fromQuery) {
      storeUtmSource(fromQuery);
    }
  }, []);

  return null;
}
