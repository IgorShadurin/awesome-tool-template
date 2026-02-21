'use client';

import { useId, useState } from "react";
import { Container } from "@/components/ui/container";
import { getHighlightStyle } from '@/lib/highlights';
import { Gift, Zap } from "lucide-react";
import type { Locale } from "@/lib/i18n/routing";
import { IOS_APP_DOWNLOAD_URL, PROJECT_NAME } from "@/config/branding";

const HEADLINE_COPY: Partial<
  Record<
    Locale,
    {
      lead: string;
      highlight: string;
      tail: string;
      subtitle?: string;
      promo?: string;
      cta: string;
    }
  >
> = {
  en: {
    lead: "Build",
    highlight: "Product-Ready",
    tail: "Landing Pages.",
    promo: "Free Trial",
    cta: "Download for Mac",
  },
  it: {
    lead: "Crea",
    highlight: "pronte per la produzione",
    tail: "pagine di destinazione.",
    subtitle: `${PROJECT_NAME} aiuta a lanciare qualsiasi strumento web con una struttura chiara, blocchi riutilizzabili e localizzazione integrata.`,
    promo: "Prova gratuita disponibile.",
    cta: "Scarica per Mac",
  },
  es: {
    lead: "Crea",
    highlight: "listo para usar",
    tail: "páginas de destino.",
    subtitle: `${PROJECT_NAME} ayuda a lanzar cualquier herramienta web con una estructura clara, bloques reutilizables y localización integrada.`,
    promo: "Prueba gratuita disponible.",
    cta: "Descargar para Mac",
  },
  de: {
    lead: "Erstelle",
    highlight: "produktionsfertig",
    tail: "Landing Pages.",
    subtitle: `${PROJECT_NAME} hilft beim Starten jedes Web-Tools mit klarer Struktur, wiederverwendbaren Blöcken und integrierter Lokalisierung.`,
    promo: "Kostenlose Testversion verfügbar.",
    cta: "Für Mac herunterladen",
  },
  fr: {
    lead: "Créez",
    highlight: "prête à démarrer",
    tail: "des landing pages.",
    subtitle: `${PROJECT_NAME} vous aide à lancer n'importe quel outil web avec une structure claire, des blocs réutilisables et une localisation intégrée.`,
    promo: "Version d'essai gratuite disponible.",
    cta: "Télécharger pour Mac",
  },
  tr: {
    lead: "Oluşturun",
    highlight: "ürün hazır",
    tail: "iniş sayfaları.",
    subtitle: `${PROJECT_NAME}, net bir yapı, yeniden kullanılabilir bloklar ve yerleşik yerelleştirme ile herhangi bir web aracını başlatmanıza yardımcı olur.`,
    promo: "Ücretsiz deneme sürümü mevcut.",
    cta: "Mac için indir",
  },
  pt: {
    lead: "Crie",
    highlight: "pronto para uso",
    tail: "páginas de destino.",
    subtitle: `${PROJECT_NAME} ajuda a lançar qualquer ferramenta web com estrutura clara, blocos reutilizáveis e localização integrada.`,
    promo: "Teste grátis disponível.",
    cta: "Baixar para Mac",
  },
  ru: {
    lead: "Создайте",
    highlight: "готовый",
    tail: "маркетинговый сайт.",
    subtitle: `${PROJECT_NAME} помогает запускать любой веб-инструмент с понятной структурой, готовыми блоками и локализацией.`,
    promo: "Бесплатная версия доступна.",
    cta: "Скачать для Mac",
  },
  pl: {
    lead: "Twórz",
    highlight: "gotowe do produkcji",
    tail: "strony docelowe.",
    subtitle: `${PROJECT_NAME} pomaga uruchamiać dowolne narzędzie webowe dzięki przejrzystej strukturze, ponownie używalnym blokom i zintegrowanej lokalizacji.`,
    promo: "Dostępny bezpłatny okres próbny.",
    cta: "Pobierz na Mac",
  },
  vi: {
    lead: "Xây",
    highlight: "chuẩn sẵn sàng",
    tail: "trang đích.",
    subtitle: `${PROJECT_NAME} giúp ra mắt bất kỳ công cụ web nào với cấu trúc rõ ràng, khối có thể tái sử dụng và bản địa hóa tích hợp.`,
    promo: "Dùng thử miễn phí.",
    cta: "Tải xuống cho Mac",
  },
};

/**
 * Headline section component for the main page title
 * Renders the primary landing headline and supporting metadata
 */
export function HeadlineSection({ locale = "en" }: { locale?: Locale }) {
  const gradientId = useId();
  const [hovered, setHovered] = useState(false);
  const fallbackCopy = HEADLINE_COPY.en!;
  const copy = HEADLINE_COPY[locale] ?? fallbackCopy;
  return (
    <section className="relative pt-12 md:pb-1">
      <Container>
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl xl:text-6xl font-bold tracking-tight">
            {copy.lead}{" "}
            <span className={getHighlightStyle('skewGrey5')}>
              {copy.highlight}
            </span>{" "}
            {copy.tail}
          </h1>
          {copy.subtitle ? (
            <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
              {copy.subtitle}
            </p>
          ) : null}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={IOS_APP_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-yellow-400 px-8 py-4 text-base font-semibold text-black shadow-lg transition hover:-translate-y-0.5 hover:bg-yellow-500 hover:shadow-xl"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onFocus={() => setHovered(true)}
              onBlur={() => setHovered(false)}
              role="button"
            >
              <Zap className="h-5 w-5 fill-black" />
              {copy.cta}
              <svg
                className={`h-6 w-6 transform transition-transform duration-200 ${hovered ? "translate-x-1" : ""}`}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`${gradientId}-arrow-gradient`} x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="#000000" />
                    <stop offset="50%" stopColor="#000000" />
                    <stop offset="100%" stopColor="#000000" />
                  </linearGradient>
                </defs>
                <path
                  d="M5 12h14"
                  stroke={`url(#${gradientId}-arrow-gradient)`}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="m13 6 6 6-6 6"
                  stroke={`url(#${gradientId}-arrow-gradient)`}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
          {copy.promo ? (
            <div className="mx-auto mt-3 mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300 bg-[linear-gradient(90deg,#fff7cc,#ffe6c7,#ffe0e0)] px-4 py-1.5 text-sm font-semibold text-amber-900 shadow-sm">
              <Gift className="h-4 w-4 text-orange-600" />
              <span>{copy.promo}</span>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
} 
