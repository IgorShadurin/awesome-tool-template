"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  EN_HOSTNAMES,
  LOCALE_DOMAINS_BY_LOCALE,
  getLocalePrefix,
  normalizePathname,
  stripLocalePrefix,
  toLocaleInternalPath,
  type Locale,
} from "@/lib/i18n/routing";
import {
  isLocaleScriptPolicyCompliant,
  LOCALE_DEFAULTS,
  getLocaleDescriptor,
} from "@/lib/i18n/config";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface LocaleSwitcherProps {
  locale: Locale;
}

export function LocaleSwitcher({ locale }: LocaleSwitcherProps) {
  const pathname = usePathname();
  const [origin, setOrigin] = useState<string | null>(null);
  const [hostname, setHostname] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setOrigin(window.location.origin);
    setHostname(window.location.hostname.toLowerCase());
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const releaseScrollLock = () => {
      document.body.removeAttribute("data-scroll-locked");
      document.body.style.removeProperty("overflow");
      document.body.style.removeProperty("pointer-events");
    };

    const frame = requestAnimationFrame(releaseScrollLock);

    return () => {
      cancelAnimationFrame(frame);
      releaseScrollLock();
    };
  }, [isOpen]);

  const currentPath = normalizePathname(pathname ?? "/");
  const currentLocaleFromPath = getLocalePrefix(currentPath);
  const pathWithoutLocale = currentLocaleFromPath ? stripLocalePrefix(currentPath) : currentPath;
  const normalizedPathWithoutLocale =
    pathWithoutLocale === "" ? "/" : pathWithoutLocale;

  const isLocaleRoutingOnSubdomain = hostname
    ? hostname === LOCALE_DOMAINS_BY_LOCALE.ru || EN_HOSTNAMES.has(hostname)
    : false;

  const buildHref = (nextLocale: Locale) => {
    if (!origin || !hostname) {
      return toLocaleInternalPath(normalizedPathWithoutLocale, nextLocale);
    }

    const normalizedPath = toLocaleInternalPath(normalizedPathWithoutLocale, nextLocale);
    if (isLocaleRoutingOnSubdomain) {
      const targetHost = LOCALE_DOMAINS_BY_LOCALE[nextLocale] || LOCALE_DOMAINS_BY_LOCALE.en;
      return `https://${targetHost}${normalizedPath}`;
    }

    return `${origin}${normalizedPath}`;
  };

  const locales = LOCALE_DEFAULTS.supported.filter((candidate) =>
    isLocaleScriptPolicyCompliant(candidate),
  );
  const orderedLocales = locales.includes(locale)
    ? locales
    : [...locales, locale].filter((item, index, list) => list.indexOf(item) === index);

  const options = orderedLocales.map((supportedLocale) => ({
    value: supportedLocale,
    label: getLocaleDescriptor(supportedLocale).displayName,
    href: buildHref(supportedLocale),
  }));

  const onLocaleChange = (nextLocale: string) => {
    const selectedLocale = nextLocale as Locale;
    if (selectedLocale === locale) {
      return;
    }

    const selected = options.find((option) => option.value === selectedLocale);
    if (!selected) {
      return;
    }

    triggerRef.current?.blur();
    window.location.assign(selected.href);
  };

  return (
    <div className="inline-flex shrink-0 items-center">
      <label htmlFor="locale-switcher" className="sr-only">
        Language
      </label>
      <Select
        value={locale}
        onValueChange={onLocaleChange}
        onOpenChange={setIsOpen}
      >
        <SelectTrigger id="locale-switcher" aria-label="Language" ref={triggerRef} className="w-[190px]">
          <SelectValue>{options.find((option) => option.value === locale)?.label ?? locale}</SelectValue>
        </SelectTrigger>
        <SelectContent className="w-[220px] min-h-0 max-h-[32rem]" position="popper" align="end">
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              <span className="block w-full truncate">{option.label}</span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
