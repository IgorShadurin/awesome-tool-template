import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { SearchCheck, Sparkles } from "lucide-react";
import type { Locale } from "@/lib/i18n/routing";
import { toLocaleInternalPath } from "@/lib/i18n/routing";

interface ViewCard {
  id: string;
  title: string;
  metric: string;
  href: string;
  imageSrc: string;
}

const COPY: Partial<Record<Locale, { title: string; description: string; metricLabel: string }>> = {
  en: {
    title: "Launch snapshots",
    description:
      "Sample pages and modules built from this template structure to help you plan your own template rollout.",
    metricLabel: "projects",
  },
  es: {
    title: "Ejemplos de lanzamientos",
    description:
      "Páginas y módulos de muestra basados en esta estructura para planificar el rollout del template.",
    metricLabel: "proyectos",
  },
  de: {
    title: "Launch-Schnappschüsse",
    description:
      "Beispielseiten und Module aus dieser Struktur, die Ihnen beim Rollout Ihrer Template-Strategie helfen.",
    metricLabel: "Projekte",
  },
  fr: {
    title: "Aperçus de lancement",
    description:
      "Pages et modules d'exemple basés sur cette structure pour planifier le déploiement de votre template.",
    metricLabel: "projets",
  },
  tr: {
    title: "Başlatma ekran görüntüleri",
    description:
      "Bu yapıdan örnek sayfalar ve modüller, şablon dağıtımınızı planlamanıza yardımcı olur.",
    metricLabel: "projeler",
  },
  pt: {
    title: "Snapshots de lançamento",
    description:
      "Páginas e módulos de exemplo dessa estrutura para ajudar a planejar o rollout do template.",
    metricLabel: "projetos",
  },
  pl: {
    title: "Zrzuty wdrożeniowe",
    description:
      "Strony i moduły przykładowe z tej struktury, aby zaplanować własny rollout template.",
    metricLabel: "projektów",
  },
  vi: {
    title: "Ảnh chụp khởi chạy",
    description:
      "Các trang và mô-đun mẫu từ cấu trúc này để giúp bạn lập kế hoạch triển khai template.",
    metricLabel: "dự án",
  },
  ru: {
    title: "Примеры структур шаблона",
    description:
      "Примеры страниц и модулей этого шаблона, которые можно быстро адаптировать под свой продукт.",
    metricLabel: "проектов",
  },
  it: {
    title: "Mockup di lancio",
    description:
      "Pagine e moduli di esempio basati su questa struttura per aiutarti a pianificare il rollout del tuo template.",
    metricLabel: "progetti",
  },
};

const CARDS: Partial<Record<Locale, ViewCard[]>> = {
  en: [
    {
      id: "1",
      title: "SaaS onboarding",
      metric: "120+",
      href: "/",
      imageSrc: "/images/placeholder/proof-saas-onboarding.png",
    },
    {
      id: "2",
      title: "Course launch page",
      metric: "340+",
      href: "/about",
      imageSrc: "/images/placeholder/proof-course-launch.png",
    },
    {
      id: "3",
      title: "B2B demo hub",
      metric: "260+",
      href: "/contact",
      imageSrc: "/images/placeholder/proof-b2b-demo.png",
    },
    {
      id: "4",
      title: "Creator toolkit landing",
      metric: "410+",
      href: "/terms",
      imageSrc: "/images/placeholder/proof-creator-toolkit.png",
    },
    {
      id: "5",
      title: "Internal dashboard",
      metric: "87+",
      href: "/privacy",
      imageSrc: "/images/placeholder/proof-internal-dashboard.png",
    },
  ],
  ru: [
    {
      id: "1",
      title: "Лендинг SaaS",
      metric: "120+",
      href: "/ru",
      imageSrc: "/images/placeholder/proof-saas-onboarding.png",
    },
    {
      id: "2",
      title: "Страница курса",
      metric: "340+",
      href: "/ru/terms",
      imageSrc: "/images/placeholder/proof-course-launch.png",
    },
    {
      id: "3",
      title: "B2B демо",
      metric: "260+",
      href: "/ru/contact",
      imageSrc: "/images/placeholder/proof-b2b-demo.png",
    },
    {
      id: "4",
      title: "Маркетинговый блок",
      metric: "410+",
      href: "/ru/privacy",
      imageSrc: "/images/placeholder/proof-creator-toolkit.png",
    },
    {
      id: "5",
      title: "Портал знаний",
      metric: "87+",
      href: "/ru/contact",
      imageSrc: "/images/placeholder/proof-internal-dashboard.png",
    },
  ],
  pl: [
    {
      id: "1",
      title: "Onboarding SaaS",
      metric: "120+",
      href: "/",
      imageSrc: "/images/placeholder/proof-saas-onboarding.png",
    },
    {
      id: "2",
      title: "Strona uruchomienia kursu",
      metric: "340+",
      href: "/about",
      imageSrc: "/images/placeholder/proof-course-launch.png",
    },
    {
      id: "3",
      title: "B2B demo hub",
      metric: "260+",
      href: "/contact",
      imageSrc: "/images/placeholder/proof-b2b-demo.png",
    },
    {
      id: "4",
      title: "Landing z narzędziami kreatora",
      metric: "410+",
      href: "/terms",
      imageSrc: "/images/placeholder/proof-creator-toolkit.png",
    },
    {
      id: "5",
      title: "Panel wewnętrzny",
      metric: "87+",
      href: "/privacy",
      imageSrc: "/images/placeholder/proof-internal-dashboard.png",
    },
  ],
  vi: [
    {
      id: "1",
      title: "Onboarding SaaS",
      metric: "120+",
      href: "/",
      imageSrc: "/images/placeholder/proof-saas-onboarding.png",
    },
    {
      id: "2",
      title: "Trang ra mắt khóa học",
      metric: "340+",
      href: "/about",
      imageSrc: "/images/placeholder/proof-course-launch.png",
    },
    {
      id: "3",
      title: "Hub demo B2B",
      metric: "260+",
      href: "/contact",
      imageSrc: "/images/placeholder/proof-b2b-demo.png",
    },
    {
      id: "4",
      title: "Landing công cụ creator",
      metric: "410+",
      href: "/terms",
      imageSrc: "/images/placeholder/proof-creator-toolkit.png",
    },
    {
      id: "5",
      title: "Dashboard nội bộ",
      metric: "87+",
      href: "/privacy",
      imageSrc: "/images/placeholder/proof-internal-dashboard.png",
    },
  ],
  it: [
    {
      id: "1",
      title: "Onboarding SaaS",
      metric: "120+",
      href: "/",
      imageSrc: "/images/placeholder/proof-saas-onboarding.png",
    },
    {
      id: "2",
      title: "Pagina lancio corso",
      metric: "340+",
      href: "/about",
      imageSrc: "/images/placeholder/proof-course-launch.png",
    },
    {
      id: "3",
      title: "Hub demo B2B",
      metric: "260+",
      href: "/contact",
      imageSrc: "/images/placeholder/proof-b2b-demo.png",
    },
    {
      id: "4",
      title: "Landing toolkit creator",
      metric: "410+",
      href: "/terms",
      imageSrc: "/images/placeholder/proof-creator-toolkit.png",
    },
    {
      id: "5",
      title: "Dashboard interna",
      metric: "87+",
      href: "/privacy",
      imageSrc: "/images/placeholder/proof-internal-dashboard.png",
    },
  ],
};

export function ViewsProofSection({ locale = "en" }: { locale?: Locale }) {
  const fallbackCopy = COPY.en as { title: string; description: string; metricLabel: string };
  const fallbackCards = CARDS.en ?? [];
  const copy = COPY[locale] ?? fallbackCopy;
  const cards = CARDS[locale] ?? fallbackCards;
  const resolvedCards = cards.map((card) => ({
    ...card,
    href: locale === "ru" ? card.href : toLocaleInternalPath(card.href, locale),
  }));

  return (
    <Section className="relative overflow-hidden bg-[linear-gradient(180deg,#f7f7f7_0%,#ffffff_100%)]">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-yellow-300/40 blur-3xl" />
      </div>
      <Container className="relative">
        <SectionHeading title={copy.title} description={copy.description} />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {resolvedCards.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="group mx-auto block w-full max-w-[180px] overflow-hidden rounded-2xl border border-border/70 bg-background shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:max-w-[170px]"
            >
              <div className="relative aspect-[9/16] overflow-hidden">
                <Image
                  src={card.imageSrc}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  quality={100}
                  className="object-cover transition duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                <div className="absolute left-1.5 top-1.5 inline-flex max-w-[calc(100%-0.75rem)] items-center gap-2 whitespace-nowrap rounded-full bg-black/70 px-2.5 py-1.5 text-sm font-semibold leading-none text-white backdrop-blur-[2px]">
                  <Sparkles className="h-4 w-4" />
                  {card.metric} {copy.metricLabel}
                </div>
                <div className="absolute bottom-2 right-2 inline-flex items-center justify-center rounded-full bg-white/90 p-1.5 text-black">
                  <SearchCheck className="h-3.5 w-3.5" />
                </div>
              </div>
              <div className="px-3 py-2">
                <p className="text-xs font-semibold text-foreground">{card.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
