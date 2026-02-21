import { PageLayout } from "@/components/page-layout";
import { HeadlineSection } from "@/components/sections/headline-section";
import { StoryTypesSection } from "@/components/sections/story-types-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { FAQSection } from "@/components/sections/faq-section";
import { CTASection } from "@/components/sections/cta-section";
import { HeroGallerySection } from "@/components/sections/hero-gallery-section";
import { ViewsProofSection } from "@/components/sections/views-proof-section";
import type { Metadata } from "next";
import { buildLocaleAlternates } from "@/lib/i18n/metadata";
import type { Locale } from "@/lib/i18n/routing";

export const metadata: Metadata = {
  alternates: buildLocaleAlternates({ path: "/" }),
};

/**
 * Main landing page for a generic template app.
 */
export default function Home({ locale = "en" }: { locale?: Locale }) {

  return (
    <PageLayout locale={locale}>
      <HeadlineSection locale={locale} />
      <FeaturesSection locale={locale} />
      <StoryTypesSection locale={locale} />
      <HowItWorksSection locale={locale} />
      <HeroGallerySection locale={locale} />
      <ViewsProofSection locale={locale} />
      <FAQSection locale={locale} />
      <CTASection locale={locale} />
    </PageLayout>
  );
}
