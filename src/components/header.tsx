import { Container } from "@/components/ui/container";
import Link from "next/link";
import Image from "next/image";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { PROJECT_NAME } from "@/config/branding";
import type { Locale } from "@/lib/i18n/routing";
import { toLocaleInternalPath } from "@/lib/i18n/routing";

/**
 * Header component with navigation links and CTA button
 */
interface HeaderProps {
  locale?: Locale;
}

export function Header({ locale = "en" }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6 md:gap-10">
            <Link href={toLocaleInternalPath("", locale)} className="flex items-center space-x-2">
              <Image
                src="/icons/android-chrome-192x192.png"
                alt={PROJECT_NAME}
                width={44}
                height={44}
                className="w-9 h-9 object-contain"
              />
              <span className="text-xl font-bold">{PROJECT_NAME}</span>
            </Link>
          {/* Navigation intentionally hidden per requirements (keep only logo + text) */}
          </div>
          <div className="flex items-center gap-4">
            <LocaleSwitcher locale={locale} />
          </div>
        </div>
      </Container>
    </header>
  );
}
