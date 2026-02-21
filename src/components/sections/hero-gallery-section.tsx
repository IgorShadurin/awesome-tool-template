import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import type { Locale } from "@/lib/i18n/routing";

type PreviewCard = {
  id: string;
  imageSrc: string;
  caption: string;
};

interface HeroCopy {
  sectionTitle?: string;
}

const PREVIEW_CARDS: PreviewCard[] = [
  {
    id: "module-1",
    imageSrc: "/images/placeholder/module-dashboard.png",
    caption: "Template dashboard",
  },
  {
    id: "module-2",
    imageSrc: "/images/placeholder/module-workflow.png",
    caption: "Workflow editor",
  },
  {
    id: "module-3",
    imageSrc: "/images/placeholder/module-analytics.png",
    caption: "Analytics panel",
  },
  {
    id: "module-4",
    imageSrc: "/images/placeholder/module-automation.png",
    caption: "Automation setup",
  },
  {
    id: "module-5",
    imageSrc: "/images/placeholder/module-onboarding.png",
    caption: "Team onboarding",
  },
];

const COPY: Partial<Record<Locale, HeroCopy>> = {
  en: {
    sectionTitle: "Template module snapshots",
  },
  it: {
    sectionTitle: "Anteprime dei moduli del template",
  },
  es: {
    sectionTitle: "Módulos de plantilla",
  },
  de: {
    sectionTitle: "Vorschaubilder der Module",
  },
  fr: {
    sectionTitle: "Aperçus des modules du template",
  },
  tr: {
    sectionTitle: "Şablon modül anlık görüntüleri",
  },
  pt: {
    sectionTitle: "Módulos do template",
  },
  pl: {
    sectionTitle: "Zrzuty modułów template",
  },
  vi: {
    sectionTitle: "Mẫu mô-đun template",
  },
  ru: {
    sectionTitle: "Примеры модулей шаблона",
  },
};

export function HeroGallerySection({ locale = "en" }: { locale?: Locale }) {
  const fallbackCopy: HeroCopy = COPY.en!;
  const copy = COPY[locale] ?? fallbackCopy;
  const cards = PREVIEW_CARDS;

  return (
    <Section className="py-6 md:py-10">
      <Container>
        {copy.sectionTitle ? (
          <SectionHeading title={copy.sectionTitle} className="mb-5 md:mb-7" />
        ) : null}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.id}
              className="group relative overflow-hidden rounded-2xl border border-border bg-background/80 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[9/16] overflow-hidden">
                <Image
                  src={card.imageSrc}
                  alt={card.caption}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  quality={100}
                  className="object-cover transition duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-4 text-sm font-medium text-foreground/80">{card.caption}</div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
