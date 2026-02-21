import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import {
  PROJECT_NAME,
  getCanonicalBaseUrl,
  getCanonicalOgImageUrl,
  getProjectSocialLinks,
} from "@/config/branding";
import { getContactEmail } from "@/config/contacts";
import { getSeoAnalyticsConfig } from "@/lib/seo/analytics";
import { UtmSourceTracker } from "@/components/utm/UtmSourceTracker";
import { LocaleDevBridge } from "@/components/locale-dev-bridge";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteBaseUrl = getCanonicalBaseUrl();
const canonicalImage = getCanonicalOgImageUrl();
const contactEmail = getContactEmail();
const SOCIAL_LINKS = getProjectSocialLinks();
const ANALYTICS = getSeoAnalyticsConfig();

export const metadata: Metadata = {
  title: `${PROJECT_NAME} | Multilingual Landing Template`,
  description: `${PROJECT_NAME} is a ready-to-use landing template for web tools, with multilingual pages, modular sections, and fast launch-ready setup.`,
  keywords: [
    "landing page template",
    "multilingual landing page",
    "template app starter",
    "web product launch",
    "i18n website",
    "route-based localization",
    "marketing modules",
    "template analytics",
    "template pages",
    "conversion-ready landing",
    "template app",
  ],
  authors: [{ name: `${PROJECT_NAME} Team` }],
  creator: PROJECT_NAME,
  publisher: PROJECT_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteBaseUrl,
  },
  category: "Technology",
  classification: "Template Platform",
  icons: {
    icon: [
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon.ico", sizes: "any" }
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }
    ],
    other: [
      { rel: "android-chrome", url: "/icons/android-chrome-192x192.png", sizes: "192x192" },
      { rel: "android-chrome", url: "/icons/android-chrome-512x512.png", sizes: "512x512" }
    ]
  },
  manifest: "/icons/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteBaseUrl,
    siteName: PROJECT_NAME,
    title: `${PROJECT_NAME} | Multilingual Landing Template`,
    description:
      `${PROJECT_NAME} provides a reusable landing template architecture for web products, complete with localization, modular pages, and launch workflow defaults.`,
    images: [
      {
        url: canonicalImage,
        width: 1200,
        height: 1200,
        alt: `${PROJECT_NAME} - Multilingual Template Landing Preview`,
        type: "image/png",
      },
    ],
  },
 	  twitter: {
    card: "summary_large_image",
    site: ANALYTICS.twitterHandle,
    creator: ANALYTICS.twitterHandle,
    title: `${PROJECT_NAME} | Template Landing App`,
    description:
      `${PROJECT_NAME} is a ready-to-use landing template for web tools with localized routes and route-level component modules.`,
    images: [
      {
        url: canonicalImage,
        alt: `${PROJECT_NAME} - Template Landing Preview`,
        width: 1200,
        height: 1200,
      },
    ],
  },
  other: {
    // LinkedIn specific tags
    "linkedin:owner": PROJECT_NAME,
    
    // Pinterest tags
    "pinterest:rich_pin": "true",
    "pinterest:media": canonicalImage,
    
    // Discord/Telegram optimization
    "theme-color": "#f59e0b",
    
    // Mobile app tags
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": PROJECT_NAME,
    "mobile-web-app-capable": "yes",
    
    // Security and privacy
    "referrer": "strict-origin-when-cross-origin",
    
    // Additional SEO tags
    "geo.region": "US",
    "geo.placename": "United States",
    "language": "en",
    "content-language": "en",
    "audience": "all",
    "rating": "general",
    "revisit-after": "7 days",
    
    // Rich snippets preparation
    "application-name": PROJECT_NAME,
    "msapplication-TileColor": "#f59e0b",
    "msapplication-config": "/icons/browserconfig.xml",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
  maximumScale: 1.0,
  minimumScale: 1.0,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#f59e0b",
};

/**
 * JSON-LD Structured Data Component
 */
function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteBaseUrl}/#organization`,
        name: PROJECT_NAME,
        url: siteBaseUrl,
        logo: {
          "@type": "ImageObject",
          url: canonicalImage,
          width: 1200,
          height: 630
        },
        description: `${PROJECT_NAME} is a multilingual landing template platform for web tools with route-aware modules and SEO-first defaults.`,
        foundingDate: "2024",
        sameAs: [
          SOCIAL_LINKS.x,
        ],
        contactPoint: {
          "@type": "ContactPoint",
          email: contactEmail,
          contactType: "customer service"
        }
      },
      {
        "@type": "WebSite",
        "@id": `${siteBaseUrl}/#website`,
        url: siteBaseUrl,
        name: PROJECT_NAME,
        description: "Reusable landing template system with multilingual support, modular sections, and ready-to-launch routing.",
        publisher: {
          "@id": `${siteBaseUrl}/#organization`
        },
        inLanguage: "en-US"
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteBaseUrl}/#software`,
        name: PROJECT_NAME,
        description: `${PROJECT_NAME} helps teams build launch-ready landing pages for web tools with built-in i18n and route composition.`,
        url: siteBaseUrl,
        applicationCategory: "TemplateApplication",
        operatingSystem: "Web Browser",
        offers: {
          "@type": "Offer",
          price: "5",
          priceCurrency: "USD",
          priceValidUntil: "2025-12-31T23:59:59Z",
          availability: "https://schema.org/InStock"
        },
        author: {
          "@id": `${siteBaseUrl}/#organization`
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          ratingCount: "143"
        }
      },
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <StructuredData />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS.gaTrackingId}`} strategy="afterInteractive" />
        <Script id="ga-gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${ANALYTICS.gaTrackingId}');
          `}
        </Script>

        <Script id="yandex-metrika" strategy="afterInteractive">
          {`
    (function(m,e,t,r,i,k,a){
      m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)}
      m[i].l=1*new Date()
      for (var j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) { return } }
      k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=${ANALYTICS.yandexId}', 'ym')

    ym(${ANALYTICS.yandexId}, 'init', {
      ssr: true,
      webvisor: true,
      clickmap: true,
      ecommerce: 'dataLayer',
      referrer: document.referrer,
      url: location.href,
      accurateTrackBounce: true,
      trackLinks: true
    })
  `}
        </Script>

        <noscript>
          <div>
            <img
                src={`https://mc.yandex.ru/watch/${ANALYTICS.yandexId}`}
                style={{ position: 'absolute', left: '-9999px' }}
                alt=""
            />
          </div>
        </noscript>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Suspense fallback={null}>
          <LocaleDevBridge />
        </Suspense>
        <UtmSourceTracker />
        {children}
        <Analytics/>
      </body>
    </html>
  );
}
