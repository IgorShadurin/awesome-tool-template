import { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageLayout } from "@/components/page-layout";
import { Section, SectionHeading } from "@/components/ui/section";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { Mail, MessageCircle } from "lucide-react";
import { PROJECT_NAME, getCanonicalBaseUrl, getCanonicalOgImageUrl } from "@/config/branding";
import { getSupportEmail } from "@/config/contacts";
import { getSeoAnalyticsConfig } from "@/lib/seo/analytics";
import type { Locale } from "@/lib/i18n/routing";

const siteBaseUrl = getCanonicalBaseUrl();
const canonicalUrl = `${siteBaseUrl}/contact`;
const canonicalImage = getCanonicalOgImageUrl();
const ANALYTICS = getSeoAnalyticsConfig();
const twitterHandle = ANALYTICS.twitterHandle;
const SUPPORT_EMAIL = getSupportEmail();

export const metadata: Metadata = {
  title: `Contact Us | ${PROJECT_NAME}: Template Support`,
  description: `Get in touch with the ${PROJECT_NAME} team for support, feedback, or launch questions.`,
  keywords: [`${PROJECT_NAME} contact`, "template support", "landing page help", "customer service", `${PROJECT_NAME} team`],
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
    title: `Contact ${PROJECT_NAME} - Template Support`,
    description: `Contact the ${PROJECT_NAME} team for support, feedback, or launch planning questions.`,
    images: [
      {
        url: canonicalImage,
        width: 1200,
        height: 630,
        alt: `Contact ${PROJECT_NAME} - Template Support`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: twitterHandle,
    creator: twitterHandle,
    title: `Contact ${PROJECT_NAME} - Template Support`,
    description: `Contact the ${PROJECT_NAME} team for support, feedback, or launch planning questions.`,
    images: [
      {
        url: canonicalImage,
        alt: `Contact ${PROJECT_NAME} - Template Support`,
        width: 1200,
        height: 630,
      },
    ],
  },
  other: {
    "article:section": "Support",
    "linkedin:owner": PROJECT_NAME,
    "pinterest:rich_pin": "true",
    "theme-color": "#f59e0b",
    // Contact-specific structured data
    "contact:email": SUPPORT_EMAIL,
    "contact:type": "customer service",
  },
};

/**
 * Contact page component
 */
export default function ContactPage({ locale = "en" }: { locale?: Locale }) {
  return (
    <PageLayout locale={locale}>
      <Section>
        <Container>
          <SectionHeading
            title="Contact Us"
            description="We'd love to hear from you. Fill out the form below or reach out directly."
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <div className="space-y-8">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-start space-x-4">
                      <div className="rounded-full bg-primary/10 p-3">
                        <Mail className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium mb-1">Email</h3>
                        <p className="text-muted-foreground">
                          <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-primary">
                            {SUPPORT_EMAIL}
                          </a>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-start space-x-4">
                      <div className="rounded-full bg-primary/10 p-3">
                        <MessageCircle className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium mb-1">Support</h3>
                        <p className="text-muted-foreground">
                          Questions about {PROJECT_NAME}? We&apos;re here to help with any issues or feature requests.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Send us a message</CardTitle>
                  <CardDescription>We&apos;ll respond to your inquiry as soon as possible.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ContactForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </PageLayout>
  );
} 
