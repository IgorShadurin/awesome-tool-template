import { Container } from "@/components/ui/container";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { IOS_APP_DOWNLOAD_URL, PROJECT_NAME } from "@/config/branding";
import type { Locale } from "@/lib/i18n/routing";
import { t } from "@/lib/i18n/messages";
import { toLocaleInternalPath } from "@/lib/i18n/routing";

/**
 * Footer component with links and copyright information
 */
interface FooterProps {
  locale?: Locale;
}

export function Footer({ locale = "en" }: FooterProps) {
  const effectiveLocale = locale || "en";
  const copy = {
    rights: t(effectiveLocale, "footer.rights"),
    privacy: t(effectiveLocale, "navigation.privacy"),
    terms: t(effectiveLocale, "navigation.terms"),
    getApp: t(effectiveLocale, "navigation.getApp"),
  };
  const appStoreAlt = locale === "ru"
    ? t(effectiveLocale, "common.appStoreAltRu", { appName: PROJECT_NAME })
    : t(effectiveLocale, "common.appStoreAlt", { appName: PROJECT_NAME });
  const privacyPath = toLocaleInternalPath("/privacy", locale);
  const termsPath = toLocaleInternalPath("/terms", locale);

  return (
    <footer className="border-t bg-background/95">
      <Container className="py-8 md:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} {PROJECT_NAME}. {copy.rights}
            </p>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
              <Link href={privacyPath} className="hover:text-foreground">
                {copy.privacy}
              </Link>
              <Link href={termsPath} className="hover:text-foreground">
                {copy.terms}
              </Link>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{copy.getApp}</p>
            <Link
              href={IOS_APP_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
            >
              <Image
                src="/app-store-badge.svg"
                alt={appStoreAlt}
                width={120}
                height={40}
                priority
              />
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
