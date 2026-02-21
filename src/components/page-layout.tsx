import React from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import type { Locale } from "@/lib/i18n/routing";

/**
 * Standard page layout with header and footer for static pages
 */
export function PageLayout({
  children,
  locale = "en",
}: {
  children: React.ReactNode;
  locale?: Locale;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header locale={locale} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} />
    </div>
  );
} 
