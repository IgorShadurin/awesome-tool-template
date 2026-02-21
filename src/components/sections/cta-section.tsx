"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { Locale } from "@/lib/i18n/routing";
import { LightningBoltIcon } from "@/components/ui/icons";
import { IOS_APP_DOWNLOAD_URL } from "@/config/branding";
import { toLocaleInternalPath } from "@/lib/i18n/routing";

const CTA_COPY: Partial<Record<Locale, { title: string; description: string; button: string; secondaryAction: string }>> = {
  en: {
    title: "Ready to use this as your starting point?",
    description:
      "Download the starter bundle and replace the dummy content with your own launch pages in minutes.",
    button: "Download Starter Bundle",
    secondaryAction: "View overview",
  },
  it: {
    title: "Pronto a usarlo come punto di partenza?",
    description:
      "Scarica il pacchetto iniziale e sostituisci in pochi minuti i contenuti segnaposto con le tue pagine di lancio.",
    button: "Scarica pacchetto iniziale",
    secondaryAction: "Vedi panoramica",
  },
  es: {
    title: "¿Listo para usar esto como base de inicio?",
    description:
      "Descarga el paquete inicial y reemplaza el contenido de marcador de posición con tus propias páginas de lanzamiento en minutos.",
    button: "Descargar paquete inicial",
    secondaryAction: "Ver resumen",
  },
  de: {
    title: "Bereit, dies als Ausgangsbasis zu nutzen?",
    description:
      "Lade das Starter-Bundle herunter und ersetze Platzhalterinhalte in Minuten durch deine eigenen Launch-Seiten.",
    button: "Starter-Paket herunterladen",
    secondaryAction: "Zur Übersicht",
  },
  fr: {
    title: "Prêt à utiliser ceci comme point de départ ?",
    description:
      "Téléchargez le pack de démarrage et remplacez le contenu fictif par vos propres pages de lancement en quelques minutes.",
    button: "Télécharger le pack de démarrage",
    secondaryAction: "Voir l’aperçu",
  },
  tr: {
    title: "Bunu başlangıç noktası olarak kullanmaya hazır mısınız?",
    description:
      "Başlangıç paketini indirip yer tutucu içeriği dakikalar içinde kendi açılış sayfalarınızla değiştirin.",
    button: "Başlangıç paketini indir",
    secondaryAction: "Genel bakışa bak",
  },
  pt: {
    title: "Pronto para usar isso como ponto de partida?",
    description:
      "Baixe o bundle inicial e troque o conteúdo de espaço reservado pelas suas páginas de lançamento em minutos.",
    button: "Baixar pacote inicial",
    secondaryAction: "Ver resumo",
  },
  pl: {
    title: "Gotowy, aby użyć tego jako punktu startowego?",
    description:
      "Pobierz gotowy pakiet i w kilka minut zamień tekst zastępczy na własne strony startowe.",
    button: "Pobierz pakiet startowy",
    secondaryAction: "Zobacz przegląd",
  },
  vi: {
    title: "Sẵn sàng dùng bản này làm điểm bắt đầu?",
    description:
      "Tải bộ khởi động và thay thế nội dung mẫu bằng trang đích của bạn trong vài phút.",
    button: "Tải gói khởi động",
    secondaryAction: "Xem tổng quan",
  },
  ru: {
    title: "Готовы использовать это как стартовый каркас?",
    description:
      "Скачайте стартовый пакет и замените заглушки своим контентом за несколько минут.",
    button: "Скачать стартовый пакет",
    secondaryAction: "Вернуться на RU-версию",
  },
};

export function CTASection({ locale = "en" }: { locale?: Locale }) {
  const fallbackCopy = CTA_COPY.en as {
    title: string;
    description: string;
    button: string;
    secondaryAction: string;
  };
  const copy = CTA_COPY[locale] ?? fallbackCopy;
  const secondaryHref = toLocaleInternalPath("/", locale);

  return (
    <Section
      id="get-started"
      className="relative overflow-hidden bg-[#fff1d6] py-12 md:py-16 lg:py-20 dark:bg-[#140c05]"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,_rgba(251,191,36,0.7),_rgba(251,191,36,0))] blur-3xl dark:bg-[radial-gradient(circle_at_center,_rgba(251,191,36,0.22),_rgba(251,191,36,0))]" />
      </div>
      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl rounded-3xl border border-white/70 bg-white/70 px-8 py-10 text-center shadow-[0_24px_70px_-40px_rgba(150,70,0,0.65)] backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:shadow-[0_24px_70px_-40px_rgba(0,0,0,0.7)] sm:px-10 sm:py-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {copy.description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={IOS_APP_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-yellow-400 px-8 py-4 text-base font-semibold text-black shadow-lg transition hover:-translate-y-0.5 hover:bg-yellow-500 hover:shadow-xl"
            >
              <LightningBoltIcon className="h-5 w-5 fill-black" />
              {copy.button}
            </a>
            <a
              href={secondaryHref}
              className="inline-flex items-center gap-3 rounded-full border border-foreground/20 px-7 py-4 text-sm font-semibold text-foreground transition hover:bg-foreground hover:text-background"
            >
              {copy.secondaryAction}
            </a>
          </div>
        </div>
      </Container>
    </Section>
  );
}
