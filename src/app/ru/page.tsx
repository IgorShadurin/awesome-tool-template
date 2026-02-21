import { HeadlineSection } from "@/components/sections/headline-section";
import { PageLayout } from "@/components/page-layout";
import { StoryTypesSection } from "@/components/sections/story-types-section";
import { HeroGallerySection } from "@/components/sections/hero-gallery-section";
import { ViewsProofSection } from "@/components/sections/views-proof-section";
import { RuHowItWorksSection } from "@/components/ru/sections/how-it-works-section";
import { FAQSection } from "@/components/sections/faq-section";
import { CTASection } from "@/components/sections/cta-section";
import type { Metadata } from "next";
import { buildLocaleAlternates } from "@/lib/i18n/metadata";
import { toAbsoluteLocaleUrl } from "@/lib/i18n/routing";
import { PROJECT_NAME } from "@/config/branding";

export const metadata: Metadata = {
  title: `Landing Template | ${PROJECT_NAME}`,
  description:
    "Готовый шаблон для любого веб-инструмента. Создайте лендинг на нескольких языках и настройте страницы под ваш запуск без привязки к конкретной доменной теме.",
  keywords: [
    `${PROJECT_NAME}`,
    "landing template",
    "multilingual landing",
    "template app",
    "marketing landing",
    "web tool launch",
    "русский интерфейс",
  ],
  alternates: buildLocaleAlternates({ path: "/", canonicalLocale: "ru" }),
  openGraph: {
    locale: "ru_RU",
    url: toAbsoluteLocaleUrl("ru", "/"),
    title: `Landing Template | ${PROJECT_NAME}`,
    description:
      "Переиспользуемый шаблон посадочной страницы для веб-инструментов с локализацией и готовой структурой.",
  },
  twitter: {
    title: `Landing Template | ${PROJECT_NAME}`,
    description:
      "Запускайте лендинг для вашего веб-сервиса за минуты на основе готовой структурированной заготовки.",
  },
};

export default function RuHomePage() {
  return (
    <PageLayout locale="ru">
      <HeadlineSection locale="ru" />
      <StoryTypesSection locale="ru" />
      <RuHowItWorksSection />
      <HeroGallerySection locale="ru" />
      <FAQSection locale="ru" />
      <ViewsProofSection locale="ru" />
      <CTASection locale="ru" />
    </PageLayout>
  );
}
