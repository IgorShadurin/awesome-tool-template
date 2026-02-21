import { Container } from "@/components/ui/container";
import { PageLayout } from "@/components/page-layout";
import type { Metadata } from "next";
import { PROJECT_NAME, getCanonicalBaseUrl, getCanonicalOgImageUrl } from "@/config/branding";
import { getSupportEmail } from "@/config/contacts";
import { getSeoAnalyticsConfig } from "@/lib/seo/analytics";
import type { Locale } from "@/lib/i18n/routing";

const siteBaseUrl = getCanonicalBaseUrl();
const canonicalUrl = `${siteBaseUrl}/privacy`;
const canonicalImage = getCanonicalOgImageUrl();
const ANALYTICS = getSeoAnalyticsConfig();
const twitterHandle = ANALYTICS.twitterHandle;
const SUPPORT_EMAIL = getSupportEmail();

export const metadata: Metadata = {
  title: `Privacy Policy | ${PROJECT_NAME}: Template Platform`,
  description: `Our privacy policy explains how ${PROJECT_NAME} handles your data and protects your privacy while using our template platform.`,
  keywords: [`${PROJECT_NAME} privacy policy`, "data protection", "template privacy", "AI tools privacy", "GDPR compliance"],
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
    title: `${PROJECT_NAME} Privacy Policy - Data Protection & Privacy`,
    description: `Learn how ${PROJECT_NAME} protects your privacy and handles your data. Our comprehensive privacy policy covers all aspects of data security and user privacy.`,
    images: [
      {
        url: canonicalImage,
        width: 1200,
        height: 630,
        alt: `${PROJECT_NAME} Privacy Policy - Data Protection`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: twitterHandle,
    creator: twitterHandle,
    title: `${PROJECT_NAME} Privacy Policy - Data Protection & Privacy`,
    description: `Learn how ${PROJECT_NAME} protects your privacy and handles your data responsibly.`,
    images: [
      {
        url: canonicalImage,
        alt: `${PROJECT_NAME} Privacy Policy - Data Protection`,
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
    "document:type": "Privacy Policy",
    "document:last_updated": "2025-01-21",
  },
};

/**
 * Privacy Policy page component
 */
export default function PrivacyPage({ locale = "en" }: { locale?: Locale }) {
  return (
    <PageLayout locale={locale}>
      <Container className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-center">Privacy Policy</h1>
          <p className="mt-4 text-muted-foreground md:text-lg text-center">Last updated: January 21, 2025</p>

          <div className="mt-10 md:mt-16 space-y-8 prose dark:prose-invert max-w-none">
            <section>
              <h2 className="text-2xl font-semibold">Introduction</h2>
              <p>
                At {PROJECT_NAME}, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, 
                and safeguard your information when you visit our website and use our template platform services.
              </p>
              <p>
                By using {PROJECT_NAME}, you consent to the data practices described in this Privacy Policy. If you do not 
                agree with the practices described here, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Information We Collect</h2>
              <p>We collect information in the following ways:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Account Information:</strong> When you sign up for {PROJECT_NAME}, we collect your email address and 
                  any other information you provide during registration.
                </li>
                <li>
                  <strong>Uploaded Files:</strong> We temporarily process uploaded files to deliver previews and support our tooling features.
                  Files are processed securely and deleted after processing is complete.
                </li>
                <li>
                  <strong>Usage Data:</strong> We collect information about how you use our service, including features 
                  accessed, processing times, and general usage patterns.
                </li>
                <li>
                  <strong>Device Information:</strong> We may collect information about your device, including IP address, 
                  browser type, and operating system for security and optimization purposes.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Provide and maintain our template platform</li>
                <li>Process your uploaded files to generate previews and support service features</li>
                <li>Communicate with you about your account and our services</li>
                <li>Improve our platform and develop new features</li>
                <li>Ensure the security and integrity of our services</li>
                <li>Comply with legal obligations and protect our rights</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Uploaded Content Handling</h2>
              <p>
                Your uploaded content is important to us, and we treat it with the utmost care:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Uploads are processed on secure systems with encryption in transit and at rest</li>
                <li>We do not store original files longer than necessary for processing</li>
                <li>Rendered outputs are available for a limited time, then permanently deleted</li>
                <li>We do not use uploaded files for model training without explicit consent</li>
                <li>Your files are never shared with third parties for any purpose</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Data Sharing and Disclosure</h2>
              <p>
                We do not sell, trade, or otherwise transfer your personal information to third parties, except in the 
                following circumstances:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>With your explicit consent</li>
                <li>To trusted service providers who assist us in operating our platform (under strict confidentiality agreements)</li>
                <li>To comply with legal obligations or protect our rights and safety</li>
                <li>In connection with a business transfer (merger, acquisition, etc.)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Data Security</h2>
              <p>
                We implement comprehensive security measures to protect your information:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>End-to-end encryption for account activity and file transfers</li>
                <li>Secure cloud infrastructure with regular security audits</li>
                <li>Access controls limiting employee access to user data</li>
                <li>Regular security training for all team members</li>
                <li>Automated monitoring for suspicious activities</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Your Rights and Choices</h2>
              <p>You have the following rights regarding your personal information:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Access and review your personal data</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your account and associated data</li>
                <li>Opt out of marketing communications</li>
                <li>Request a copy of your data in a portable format</li>
              </ul>
              <p>
                To exercise any of these rights, please contact us at{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary hover:underline">
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Cookies and Tracking</h2>
              <p>
                We use cookies and similar technologies to enhance your experience and analyze our service usage. 
                You can control cookie settings through your browser preferences.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Children&apos;s Privacy</h2>
              <p>
                {PROJECT_NAME} is not intended for use by children under 13. We do not knowingly collect personal information 
                from children under 13. If we become aware that we have collected such information, we will promptly 
                delete it.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any material changes by 
                posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Contact Us</h2>
              <p>If you have any questions about this Privacy Policy, please contact us at:</p>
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
