import { Container } from "@/components/ui/container";
import { PageLayout } from "@/components/page-layout";
import type { Metadata } from "next";
import { PROJECT_NAME, getCanonicalBaseUrl, getCanonicalOgImageUrl } from "@/config/branding";
import { getSupportEmail } from "@/config/contacts";
import { getSeoAnalyticsConfig } from "@/lib/seo/analytics";
import type { Locale } from "@/lib/i18n/routing";

const siteBaseUrl = getCanonicalBaseUrl();
const canonicalUrl = `${siteBaseUrl}/about`;
const canonicalImage = getCanonicalOgImageUrl();
const SUPPORT_EMAIL = getSupportEmail();
const ANALYTICS = getSeoAnalyticsConfig();
const twitterHandle = ANALYTICS.twitterHandle;

export const metadata: Metadata = {
  title: `About ${PROJECT_NAME} | Template Landing Platform`,
  description: `Learn how ${PROJECT_NAME} helps teams launch multilingual landing pages for web products with reusable sections and SEO-first defaults.`,
  keywords: [
    `${PROJECT_NAME} landing template`,
    "template app",
    "landing page platform",
    "multilingual landing",
    "i18n startup template",
    "route-based pages",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: canonicalUrl,
    siteName: PROJECT_NAME,
    title: `About ${PROJECT_NAME} | Template Landing Platform`,
    description:
      `Learn how ${PROJECT_NAME} helps product teams ship localized landing pages with prebuilt modules and route-aware page structure.`,
    images: [
      {
        url: canonicalImage,
        width: 1200,
        height: 630,
        alt: `About ${PROJECT_NAME} - Template Landing Platform`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: twitterHandle,
    creator: twitterHandle,
    title: `About ${PROJECT_NAME} | Template Landing Platform`,
    description: `Get a complete overview of how ${PROJECT_NAME} is structured for fast, multilingual landing-page launch.`,
    images: [
      {
        url: canonicalImage,
        alt: `About ${PROJECT_NAME} - Template Landing Platform`,
        width: 1200,
        height: 630,
      },
    ],
  },
  other: {
    "article:section": "Company",
    "article:author": `${PROJECT_NAME} Team`,
    "article:published_time": "2025-03-01T00:00:00.000Z",
    "article:modified_time": "2025-11-05T00:00:00.000Z",
    "linkedin:owner": PROJECT_NAME,
    "pinterest:rich_pin": "true",
    "theme-color": "#f59e0b",
  },
};

/**
 * About page component for the template landing platform
 */
export default function AboutPage({ locale = "en" }: { locale?: Locale }) {
  return (
    <PageLayout locale={locale}>
      <Container className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Built to start landing pages for every web product
          </h1>
          <p className="mt-4 text-muted-foreground md:text-lg">
            {`${PROJECT_NAME}`} is a production-ready template app for web tools.
            It gives teams a repeatable structure, multilingual routing, and module-based sections that
            speed up launch while keeping localization consistent.
          </p>
        </div>

        <div className="mx-auto mt-10 flex max-w-5xl flex-col gap-12 md:mt-16">
          <section className="space-y-5">
            <h2 className="text-2xl font-semibold">Why this template exists</h2>
            <p className="text-base text-muted-foreground">
              Teams building tools often spend too much time rebuilding the same page structure.
              This project replaces that overhead with a reusable pattern for landing, pricing, contact,
              legal, and module-focused pages.
            </p>
            <p className="text-base text-muted-foreground">
              It is optimized for quick adaptation: update the copy, swap assets, turn on locale routes,
              and deploy a product-ready landing in hours instead of weeks.
            </p>
          </section>

          <section className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold">What this template provides</h2>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-yellow-400" />
                  <span>Modular page sections for hero, trust, pricing, and support blocks.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-yellow-400" />
                  <span>Locale-aware routing and translations for scalable global launches.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-yellow-400" />
                  <span>Built-in SEO defaults and schema-oriented metadata for search-friendly landing pages.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-yellow-400" />
                  <span>Ready-to-edit config and component patterns for teams with custom styles and CTAs.</span>
                </li>
              </ul>
            </div>
            <div className="space-y-4 rounded-3xl border border-border bg-muted/20 p-6 backdrop-blur">
              <h3 className="text-lg font-semibold">Who this is for</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>Founders launching a minimum viable landing page quickly.</li>
                <li>Product and growth teams standardizing content across campaigns.</li>
                <li>Agencies managing multi-brand pages and repeatable marketing systems.</li>
              </ul>
              <p className="text-sm text-muted-foreground/80">
                If you need a predictable template baseline and clear structure across languages,
                this project is built for that use case.
              </p>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-semibold">How it ships</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-border/60 bg-background/80 p-5 shadow-sm">
                <h3 className="text-lg font-medium">Fast setup</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Start with a tuned baseline and replace messaging through configuration-driven data.
                </p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-background/80 p-5 shadow-sm">
                <h3 className="text-lg font-medium">Localization first</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Locale prefixes, fallbacks, and alternates are prebuilt so global routes work from day one.
                </p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-background/80 p-5 shadow-sm">
                <h3 className="text-lg font-medium">Governed launch</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  SEO metadata, legal pages, and CTA conversion areas are included so every route is production-friendly.
                </p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-background/80 p-5 shadow-sm">
                <h3 className="text-lg font-medium">Iterate safely</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Keep content cleanly separated for future rewrites while preserving visual and structural consistency.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-semibold">Team and support</h2>
            <p className="text-base text-muted-foreground">
              The product system is intentionally small: a core template stack plus clear extension points.
              We continuously refine structure and content defaults to keep the base useful across different launches.
            </p>
            <p className="text-base text-muted-foreground">
              We&apos;re available for help on implementation details, localization planning, and landing setup:
              <a className="ml-1 font-medium text-primary" href={`mailto:${SUPPORT_EMAIL}`}>
                {SUPPORT_EMAIL}
              </a>
            </p>
          </section>
        </div>
      </Container>
    </PageLayout>
  );
}
