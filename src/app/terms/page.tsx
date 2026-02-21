import { Container } from "@/components/ui/container";
import { PageLayout } from "@/components/page-layout";
import type { Metadata } from "next";
import { PROJECT_NAME, getCanonicalBaseUrl, getCanonicalOgImageUrl } from "@/config/branding";
import { getSupportEmail } from "@/config/contacts";
import { getSeoAnalyticsConfig } from "@/lib/seo/analytics";
import type { Locale } from "@/lib/i18n/routing";

const siteBaseUrl = getCanonicalBaseUrl();
const canonicalUrl = `${siteBaseUrl}/terms`;
const canonicalImage = getCanonicalOgImageUrl();
const ANALYTICS = getSeoAnalyticsConfig();
const twitterHandle = ANALYTICS.twitterHandle;
const SUPPORT_EMAIL = getSupportEmail();

export const metadata: Metadata = {
  title: `Terms of Service | ${PROJECT_NAME}: Template Platform`,
  description: `Terms of Service for ${PROJECT_NAME}. Read our terms and conditions for using our multilingual template platform.`,
  keywords: [`${PROJECT_NAME} terms of service`, "template terms", "platform terms", "user agreement", "service conditions"],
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
    title: `${PROJECT_NAME} Terms of Service - User Agreement & Conditions`,
    description: `Read ${PROJECT_NAME}'s Terms of Service to understand the terms and conditions for using our template platform.`,
    images: [
      {
        url: canonicalImage,
        width: 1200,
        height: 630,
        alt: `${PROJECT_NAME} Terms of Service - User Agreement`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: twitterHandle,
    creator: twitterHandle,
    title: `${PROJECT_NAME} Terms of Service - User Agreement & Conditions`,
    description: `Read ${PROJECT_NAME}'s Terms of Service for our template platform.`,
    images: [
      {
        url: canonicalImage,
        alt: `${PROJECT_NAME} Terms of Service - User Agreement`,
        width: 1200,
        height: 630,
      },
    ],
  },
  other: {
    "article:section": "Legal",
    "article:author": `${PROJECT_NAME} Legal Team`,
    "linkedin:owner": PROJECT_NAME,
    "pinterest:rich_pin": "true",
    "theme-color": "#f59e0b",
    "document:type": "Terms of Service",
    "document:last_updated": "2025-01-21",
  },
};

/**
 * Terms of Service page component
 */
export default function TermsPage({ locale = "en" }: { locale?: Locale }) {
  return (
    <PageLayout locale={locale}>
      <Container className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-center">Terms of Service</h1>
          <p className="mt-4 text-muted-foreground md:text-lg text-center">Last updated: January 21, 2025</p>

          <div className="mt-10 md:mt-16 space-y-8 prose dark:prose-invert max-w-none">
              <section>
                <h2 className="text-2xl font-semibold">Acceptance of Terms</h2>
                <p>
                By accessing and using {PROJECT_NAME} (&quot;the Service&quot;), you accept and agree to be bound by the terms 
                and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

              <section>
                <h2 className="text-2xl font-semibold">Description of Service</h2>
                <p>
                {PROJECT_NAME} is a reusable landing template platform for web tools. It combines multilingual routes,
                modular sections, and configurable SEO content to help you launch consistent product pages quickly
                in multiple languages and market categories.
                </p>
              </section>

            <section>
              <h2 className="text-2xl font-semibold">User Accounts</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>You must provide accurate and complete information when creating an account</li>
                <li>You are responsible for maintaining the confidentiality of your account credentials</li>
                <li>You are responsible for all activities that occur under your account</li>
                <li>You must notify us immediately of any unauthorized use of your account</li>
                <li>We reserve the right to suspend or terminate accounts that violate these terms</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Acceptable Use Policy</h2>
              <p>When using {PROJECT_NAME}, you agree NOT to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Upload content that is illegal, harmful, threatening, abusive, or violates any laws</li>
                <li>Upload content that infringes on intellectual property rights of others</li>
                <li>Upload content containing malware, viruses, or other harmful code</li>
                <li>Use the service to create content that promotes hate speech, harassment, or discrimination</li>
                <li>Attempt to reverse engineer, hack, or compromise our service security</li>
                <li>Use automated systems to access the service without authorization</li>
                <li>Share your account credentials with others</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Content and Intellectual Property</h2>
                <p>
                <strong>Your Content:</strong> You retain all rights to your original content. By uploading materials
                to {PROJECT_NAME}, you grant us a limited license to process those files to deliver previews and platform
                features.
                </p>
                <p>
                <strong>Rendered Content:</strong> You own the generated output created through the template system.
                Underlying code, templates, and engine logic remain our intellectual property.
                </p>
              <p>
                <strong>Our Content:</strong> All aspects of {PROJECT_NAME}, including our AI technology, interface, and branding, 
                are protected by intellectual property laws and remain our exclusive property.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Payment and Billing</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Subscription fees are billed in advance on a weekly or monthly or annual basis</li>
                <li>All fees are non-refundable except as required by law</li>
                <li>We reserve the right to change our pricing with 30 days notice</li>
                <li>Failure to pay may result in service suspension or termination</li>
                <li>You are responsible for any taxes applicable to your subscription</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Service Availability</h2>
              <p>
                While we strive to maintain high service availability, we cannot guarantee uninterrupted access to {PROJECT_NAME}. 
                We may need to perform maintenance, updates, or address technical issues that could temporarily affect 
                service availability.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Privacy and Data</h2>
              <p>
                Your privacy is important to us. Our collection and use of personal information is governed by our 
                Privacy Policy, which is incorporated into these Terms of Service by reference.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Disclaimers and Limitations</h2>
              <p>
                <strong>Service Disclaimer:</strong> {PROJECT_NAME} is provided &quot;as is&quot; without warranties of any kind. 
                We do not guarantee that the service will meet your specific requirements or be error-free.
              </p>
              <p>
                <strong>Limitation of Liability:</strong> In no event shall {PROJECT_NAME} be liable for any indirect, incidental, 
                special, or consequential damages arising from your use of the service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Termination</h2>
              <p>
                Either party may terminate this agreement at any time. Upon termination:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Your access to the service will be suspended</li>
                <li>Your content will be deleted according to our data retention policy</li>
                <li>Any outstanding fees remain due and payable</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. We will notify users of material changes via 
                email or through the service. Continued use of {PROJECT_NAME} after changes constitutes acceptance of the new terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Governing Law</h2>
              <p>
                These terms are governed by and construed in accordance with applicable laws. Any disputes will be 
                resolved through binding arbitration.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Contact Information</h2>
              <p>If you have questions about these Terms of Service, please contact us at:</p>
              <p>
                Email:{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary hover:underline">
                  {SUPPORT_EMAIL}
                </a>
              </p>
            </section>
          </div>
        </div>
      </Container>
    </PageLayout>
  );
} 
