import type { ComponentType } from "react";
import { type Locale, LOCALE_DEFAULTS } from "@/lib/i18n/config";
import HomePage from "@/app/page";
import AboutPage from "@/app/about/page";
import PrivacyPage from "@/app/privacy/page";
import TermsPage from "@/app/terms/page";
import ContactPage from "@/app/contact/page";
import RuHomePage from "@/app/ru/page";
import RuPrivacyPage from "@/app/ru/privacy/page";
import RuTermsPage from "@/app/ru/terms/page";

export type LocalizedRouteKey = "home" | "about" | "contact" | "privacy" | "terms" | "hello";

type RouteHandler = ComponentType<{ locale?: Locale }>;

type LocaleAwarePage = ComponentType<{ locale?: Locale }>;

function withLocale(Component: LocaleAwarePage, locale: Locale): RouteHandler {
  return function LocalizedRouteComponent() {
    return <Component locale={locale} />;
  };
}

const HomeEsPage = withLocale(HomePage, "es");
const HomeDePage = withLocale(HomePage, "de");
const HomeFrPage = withLocale(HomePage, "fr");
const HomePtPage = withLocale(HomePage, "pt");
const HomeItPage = withLocale(HomePage, "it");
const HomePlPage = withLocale(HomePage, "pl");
const HomeViPage = withLocale(HomePage, "vi");
const HomeTrPage = withLocale(HomePage, "tr");
const AboutEsPage = withLocale(AboutPage, "es");
const AboutDePage = withLocale(AboutPage, "de");
const AboutFrPage = withLocale(AboutPage, "fr");
const AboutPtPage = withLocale(AboutPage, "pt");
const AboutItPage = withLocale(AboutPage, "it");
const AboutPlPage = withLocale(AboutPage, "pl");
const AboutViPage = withLocale(AboutPage, "vi");
const AboutTrPage = withLocale(AboutPage, "tr");
const ContactEsPage = withLocale(ContactPage, "es");
const ContactDePage = withLocale(ContactPage, "de");
const ContactFrPage = withLocale(ContactPage, "fr");
const ContactPtPage = withLocale(ContactPage, "pt");
const ContactItPage = withLocale(ContactPage, "it");
const ContactPlPage = withLocale(ContactPage, "pl");
const ContactViPage = withLocale(ContactPage, "vi");
const ContactTrPage = withLocale(ContactPage, "tr");
const PrivacyEsPage = withLocale(PrivacyPage, "es");
const PrivacyDePage = withLocale(PrivacyPage, "de");
const PrivacyFrPage = withLocale(PrivacyPage, "fr");
const PrivacyPtPage = withLocale(PrivacyPage, "pt");
const PrivacyItPage = withLocale(PrivacyPage, "it");
const PrivacyPlPage = withLocale(PrivacyPage, "pl");
const PrivacyViPage = withLocale(PrivacyPage, "vi");
const PrivacyTrPage = withLocale(PrivacyPage, "tr");
const TermsEsPage = withLocale(TermsPage, "es");
const TermsDePage = withLocale(TermsPage, "de");
const TermsFrPage = withLocale(TermsPage, "fr");
const TermsPtPage = withLocale(TermsPage, "pt");
const TermsItPage = withLocale(TermsPage, "it");
const TermsPlPage = withLocale(TermsPage, "pl");
const TermsViPage = withLocale(TermsPage, "vi");
const TermsTrPage = withLocale(TermsPage, "tr");

export interface RouteDefinition {
  keys: Record<Locale, ReadonlyArray<string>>;
  handlers: Partial<Record<Locale, RouteHandler>>;
}

export type TemplateRouteMeta = {
  defaultPriority: number;
  changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
};

export interface TemplatePageConfig {
  key: LocalizedRouteKey;
  description: string;
  routeMeta: TemplateRouteMeta;
  definition: RouteDefinition;
}

export const ROUTE_META: Record<LocalizedRouteKey, TemplateRouteMeta> = {
  home: { defaultPriority: 1, changeFrequency: "weekly" },
  about: { defaultPriority: 0.8, changeFrequency: "monthly" },
  contact: { defaultPriority: 0.7, changeFrequency: "monthly" },
  privacy: { defaultPriority: 0.4, changeFrequency: "monthly" },
  terms: { defaultPriority: 0.4, changeFrequency: "monthly" },
  hello: { defaultPriority: 0.3, changeFrequency: "yearly" },
};

function FallbackHello() {
  return <h1>Localized hello route sample</h1>;
}

export const TEMPLATE_ROUTE_CONFIGS: Record<LocalizedRouteKey, TemplatePageConfig> = {
  home: {
    key: "home",
    description: "Landing page route, reused across locales when no separate localized implementation exists.",
    routeMeta: ROUTE_META.home,
    definition: {
      keys: {
        en: [""],
        es: [""],
        pt: [""],
        fr: [""],
        de: [""],
        it: [""],
        tr: [""],
        pl: [""],
        vi: [""],
        ru: [""],
      },
      handlers: {
        en: HomePage,
        ru: RuHomePage,
        es: HomeEsPage,
        pt: HomePtPage,
        fr: HomeFrPage,
        de: HomeDePage,
        it: HomeItPage,
        tr: HomeTrPage,
        pl: HomePlPage,
        vi: HomeViPage,
      },
    },
  },
  about: {
    key: "about",
    description: "Shared About page route.",
    routeMeta: ROUTE_META.about,
    definition: {
      keys: {
        en: ["about"],
        es: ["about"],
        pt: ["about"],
        fr: ["about"],
        de: ["about"],
        it: ["about"],
        tr: ["about"],
        pl: ["about"],
        vi: ["about"],
        ru: ["about"],
      },
      handlers: {
        en: AboutPage,
        ru: AboutPage,
        es: AboutEsPage,
        pt: AboutPtPage,
        fr: AboutFrPage,
        de: AboutDePage,
        it: AboutItPage,
        tr: AboutTrPage,
        pl: AboutPlPage,
        vi: AboutViPage,
      },
    },
  },
  contact: {
    key: "contact",
    description: "Contact page route.",
    routeMeta: ROUTE_META.contact,
    definition: {
      keys: {
        en: ["contact"],
        es: ["contact"],
        pt: ["contact"],
        fr: ["contact"],
        de: ["contact"],
        it: ["contact"],
        tr: ["contact"],
        pl: ["contact"],
        vi: ["contact"],
        ru: ["contact"],
      },
      handlers: {
        en: ContactPage,
        ru: ContactPage,
        es: ContactEsPage,
        pt: ContactPtPage,
        fr: ContactFrPage,
        de: ContactDePage,
        it: ContactItPage,
        tr: ContactTrPage,
        pl: ContactPlPage,
        vi: ContactViPage,
      },
    },
  },
  privacy: {
    key: "privacy",
    description: "Privacy policy route.",
    routeMeta: ROUTE_META.privacy,
    definition: {
      keys: {
        en: ["privacy"],
        es: ["privacy"],
        pt: ["privacy"],
        fr: ["privacy"],
        de: ["privacy"],
        it: ["privacy"],
        tr: ["privacy"],
        pl: ["privacy"],
        vi: ["privacy"],
        ru: ["privacy"],
      },
      handlers: {
        en: PrivacyPage,
        ru: RuPrivacyPage,
        es: PrivacyEsPage,
        pt: PrivacyPtPage,
        fr: PrivacyFrPage,
        de: PrivacyDePage,
        it: PrivacyItPage,
        tr: PrivacyTrPage,
        pl: PrivacyPlPage,
        vi: PrivacyViPage,
      },
    },
  },
  terms: {
    key: "terms",
    description: "Terms of service route.",
    routeMeta: ROUTE_META.terms,
    definition: {
      keys: {
        en: ["terms"],
        es: ["terms"],
        pt: ["terms"],
        fr: ["terms"],
        de: ["terms"],
        it: ["terms"],
        tr: ["terms"],
        pl: ["terms"],
        vi: ["terms"],
        ru: ["terms"],
      },
      handlers: {
        en: TermsPage,
        ru: RuTermsPage,
        es: TermsEsPage,
        pt: TermsPtPage,
        fr: TermsFrPage,
        de: TermsDePage,
        it: TermsItPage,
        tr: TermsTrPage,
        pl: TermsPlPage,
        vi: TermsViPage,
      },
    },
  },
  hello: {
    key: "hello",
    description: "Template sample route for locale-specific slug and handler behavior.",
    routeMeta: ROUTE_META.hello,
    definition: {
      keys: {
        en: ["hello"],
        es: ["hola"],
        pt: ["olá"],
        fr: ["bonjour"],
        de: ["hallo"],
        it: ["ciao"],
        tr: ["merhaba"],
        pl: ["cześć"],
        vi: ["xin-chao"],
        ru: ["privet"],
      },
      handlers: {
        en: FallbackHello,
        es: FallbackHello,
        pt: FallbackHello,
        fr: FallbackHello,
        de: FallbackHello,
        it: FallbackHello,
        tr: FallbackHello,
        pl: FallbackHello,
        vi: FallbackHello,
        ru: FallbackHello,
      },
    },
  },
};

export const ROUTE_CATALOG: Record<LocalizedRouteKey, RouteDefinition> = {
  home: {
    keys: {
      en: [""],
      es: [""],
      pt: [""],
      fr: [""],
      de: [""],
      it: [""],
      tr: [""],
      pl: [""],
      vi: [""],
      ru: [""],
    },
      handlers: {
        en: HomePage,
        ru: RuHomePage,
        es: HomeEsPage,
        pt: HomePtPage,
        fr: HomeFrPage,
        de: HomeDePage,
        it: HomeItPage,
        tr: HomeTrPage,
        pl: HomePlPage,
        vi: HomeViPage,
      },
    },
  about: {
    keys: {
      en: ["about"],
      es: ["about"],
      pt: ["about"],
      fr: ["about"],
      de: ["about"],
      it: ["about"],
      tr: ["about"],
      pl: ["about"],
      vi: ["about"],
      ru: ["about"],
    },
      handlers: {
        en: AboutPage,
        ru: AboutPage,
        es: AboutEsPage,
        pt: AboutPtPage,
        fr: AboutFrPage,
        de: AboutDePage,
        it: AboutItPage,
        tr: AboutTrPage,
        pl: AboutPlPage,
        vi: AboutViPage,
      },
    },
  contact: {
    keys: {
      en: ["contact"],
      es: ["contact"],
      pt: ["contact"],
      fr: ["contact"],
      de: ["contact"],
      it: ["contact"],
      tr: ["contact"],
      pl: ["contact"],
      vi: ["contact"],
      ru: ["contact"],
    },
      handlers: {
        en: ContactPage,
        ru: ContactPage,
        es: ContactEsPage,
        pt: ContactPtPage,
        fr: ContactFrPage,
        de: ContactDePage,
        it: ContactItPage,
        tr: ContactTrPage,
        pl: ContactPlPage,
        vi: ContactViPage,
      },
    },
  privacy: {
    keys: {
      en: ["privacy"],
      es: ["privacy"],
      pt: ["privacy"],
      fr: ["privacy"],
      de: ["privacy"],
      it: ["privacy"],
      tr: ["privacy"],
      pl: ["privacy"],
      vi: ["privacy"],
      ru: ["privacy"],
    },
      handlers: {
        en: PrivacyPage,
        ru: RuPrivacyPage,
        es: PrivacyEsPage,
        pt: PrivacyPtPage,
        fr: PrivacyFrPage,
        de: PrivacyDePage,
        it: PrivacyItPage,
        tr: PrivacyTrPage,
        pl: PrivacyPlPage,
        vi: PrivacyViPage,
      },
    },
  terms: {
    keys: {
      en: ["terms"],
      es: ["terms"],
      pt: ["terms"],
      fr: ["terms"],
      de: ["terms"],
      it: ["terms"],
      tr: ["terms"],
      pl: ["terms"],
      vi: ["terms"],
      ru: ["terms"],
    },
      handlers: {
        en: TermsPage,
        ru: RuTermsPage,
        es: TermsEsPage,
        pt: TermsPtPage,
        fr: TermsFrPage,
        de: TermsDePage,
        it: TermsItPage,
        tr: TermsTrPage,
        pl: TermsPlPage,
        vi: TermsViPage,
      },
    },
  hello: {
    keys: {
      en: ["hello"],
      es: ["hola"],
      pt: ["olá"],
      fr: ["bonjour"],
      de: ["hallo"],
      it: ["ciao"],
      tr: ["merhaba"],
      pl: ["cześć"],
      vi: ["xin-chao"],
      ru: ["privet"],
    },
    handlers: {
      en: FallbackHello,
      es: FallbackHello,
      pt: FallbackHello,
      fr: FallbackHello,
      de: FallbackHello,
      it: FallbackHello,
      tr: FallbackHello,
      pl: FallbackHello,
      vi: FallbackHello,
      ru: FallbackHello,
    },
  },
};

export function getRouteConfig(routeKey: LocalizedRouteKey): TemplatePageConfig {
  return TEMPLATE_ROUTE_CONFIGS[routeKey];
}

export function getPrimaryLocaleRouteSlug(locale: string, routeKey: LocalizedRouteKey): string {
  const normalizedLocale = LOCALE_DEFAULTS.supported.includes(locale as Locale)
    ? (locale as Locale)
    : LOCALE_DEFAULTS.defaultLocale;
  const definition = ROUTE_CATALOG[routeKey];
  return definition.keys[normalizedLocale]?.[0] ?? "";
}

export function listLocaleRouteSlugs(locale: string): Record<LocalizedRouteKey, ReadonlyArray<string>> {
  const normalizedLocale = LOCALE_DEFAULTS.supported.includes(locale as Locale)
    ? (locale as Locale)
    : LOCALE_DEFAULTS.defaultLocale;

  return Object.fromEntries(
    Object.entries(ROUTE_CATALOG).map(([key, route]) => [key, route.keys[normalizedLocale] || []]),
  ) as Record<LocalizedRouteKey, ReadonlyArray<string>>;
}

function normalizeSlug(pathname: string): string {
  return pathname
    .split("/")
    .filter((part) => part.length > 0)
    .join("/");
}

export function resolveRouteHandler(locale: string, slugSegments: string[]): {
  key: LocalizedRouteKey | null;
  Component: RouteHandler | null;
} {
  const normalizedLocale = LOCALE_DEFAULTS.supported.includes(locale as Locale)
    ? (locale as Locale)
    : LOCALE_DEFAULTS.defaultLocale;
  const normalizedSlug = normalizeSlug(slugSegments.join("/"));

  for (const [key, route] of Object.entries(ROUTE_CATALOG) as Array<
    [LocalizedRouteKey, RouteDefinition]
  >) {
    const localizedSlugs = route.keys[normalizedLocale] || [];
    if (localizedSlugs.includes(normalizedSlug)) {
      const Handler = route.handlers[normalizedLocale] || route.handlers[LOCALE_DEFAULTS.defaultLocale];
      if (Handler) {
        return { key, Component: Handler };
      }
    }
  }

  if (normalizedSlug === "") {
    const fallback = ROUTE_CATALOG.home.handlers[normalizedLocale] || ROUTE_CATALOG.home.handlers[LOCALE_DEFAULTS.defaultLocale];
    if (fallback) {
      return { key: "home", Component: fallback };
    }
  }

  return { key: null, Component: null };
}
