import React from "react";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, NotebookPen, Workflow, Rocket } from "lucide-react";
import type { Locale } from "@/lib/i18n/routing";

interface HowItWorksStep {
  step: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const CONTENT: Partial<Record<Locale, { heading: { title: string; description: string }; steps: HowItWorksStep[] }>> = {
  en: {
    heading: {
      title: "From copy to launch in three steps",
      description: "A practical flow you can reuse for every product page.",
    },
    steps: [
      {
        step: "1",
        icon: <NotebookPen className="h-8 w-8" />,
        title: "Choose the landing goal",
        description: "Pick a launch goal: signup, demo request, or feature announcement.",
      },
      {
        step: "2",
        icon: <Workflow className="h-8 w-8" />,
        title: "Tailor the sections",
        description: "Swap placeholder copy, adjust calls to action, and align pricing and feature messaging.",
      },
      {
        step: "3",
        icon: <Rocket className="h-8 w-8" />,
        title: "Publish and monitor",
        description: "Go live with one deployment, then use analytics to iterate quickly.",
      },
    ],
  },
  it: {
    heading: {
      title: "Dall'idea al lancio in tre passaggi",
      description: "Un flusso pratico che puoi riutilizzare per ogni pagina prodotto.",
    },
    steps: [
      {
        step: "1",
        icon: <NotebookPen className="h-8 w-8" />,
        title: "Scegli l'obiettivo della landing",
        description: "Seleziona un obiettivo di lancio: iscrizione, richiesta demo o annuncio funzione.",
      },
      {
        step: "2",
        icon: <Workflow className="h-8 w-8" />,
        title: "Adatta le sezioni",
        description: "Sostituisci i testi segnaposto, allinea CTA e messaggi su prezzi e feature.",
      },
      {
        step: "3",
        icon: <Rocket className="h-8 w-8" />,
        title: "Pubblica e monitora",
        description: "Vai live con un singolo deploy e poi usa le metriche per iterare rapidamente.",
      },
    ],
  },
  es: {
    heading: {
      title: "De la idea al lanzamiento en tres pasos",
      description: "Un flujo práctico que puedes reutilizar para cada página de producto.",
    },
    steps: [
      {
        step: "1",
        icon: <NotebookPen className="h-8 w-8" />,
        title: "Elige el objetivo del landing",
        description: "Selecciona un objetivo de lanzamiento: registro, solicitud de demo o anuncio de función.",
      },
      {
        step: "2",
        icon: <Workflow className="h-8 w-8" />,
        title: "Ajusta las secciones",
        description: "Reemplaza texto de marcador, ajusta llamadas a la acción y alinea precios y mensajes de valor.",
      },
      {
        step: "3",
        icon: <Rocket className="h-8 w-8" />,
        title: "Publica y monitorea",
        description: "Lanza con un solo despliegue y usa analíticas para iterar con rapidez.",
      },
    ],
  },
  de: {
    heading: {
      title: "Von der Idee bis zum Launch in drei Schritten",
      description: "Ein praktischer Ablauf, den du für jede Produktseite wiederverwenden kannst.",
    },
    steps: [
      {
        step: "1",
        icon: <NotebookPen className="h-8 w-8" />,
        title: "Wähle das Ziel der Landing",
        description:
          "Wähle ein Launch-Ziel: Anmeldung, Demo-Anfrage oder Feature-Preview.",
      },
      {
        step: "2",
        icon: <Workflow className="h-8 w-8" />,
        title: "Passe die Abschnitte an",
        description:
          "Ersetze Platzhaltertexte, passe Calls to Action an und gleiche Preis- und Funktionskommunikation ab.",
      },
      {
        step: "3",
        icon: <Rocket className="h-8 w-8" />,
        title: "Veröffentlichen und nachverfolgen",
        description: "Starte mit einem Deployment und nutze Analytics für schnelle Iterationen.",
      },
    ],
  },
  fr: {
    heading: {
      title: "De l'idée au lancement en trois étapes",
      description: "Un flux pratique que vous pouvez réutiliser pour chaque page produit.",
    },
    steps: [
      {
        step: "1",
        icon: <NotebookPen className="h-8 w-8" />,
        title: "Choisissez l'objectif du landing",
        description: "Choisissez un objectif de lancement: inscription, demande de démo ou annonce de fonctionnalité.",
      },
      {
        step: "2",
        icon: <Workflow className="h-8 w-8" />,
        title: "Adaptez les sections",
        description:
          "Remplacez le texte placeholder, ajustez les appels à l'action et alignez prix et messages de valeur.",
      },
      {
        step: "3",
        icon: <Rocket className="h-8 w-8" />,
        title: "Publiez et suivez",
        description: "Publiez avec un seul déploiement, puis utilisez les analyses pour itérer rapidement.",
      },
    ],
  },
  tr: {
    heading: {
      title: "Üç adımda fikirden lansmana",
      description: "Her ürün sayfası için yeniden kullanabileceğiniz pratik bir akış.",
    },
    steps: [
      {
        step: "1",
        icon: <NotebookPen className="h-8 w-8" />,
        title: "Landing hedefini seçin",
        description: "Lansman hedefini seçin: kayıt, demo talebi veya özellik tanıtımı.",
      },
      {
        step: "2",
        icon: <Workflow className="h-8 w-8" />,
        title: "Bölümleri ayarlayın",
        description:
          "Placeholder metinlerini değiştirin, çağrı butonlarını düzenleyin ve fiyat/mesajlama uyumunu yapın.",
      },
      {
        step: "3",
        icon: <Rocket className="h-8 w-8" />,
        title: "Yayınlayın ve takip edin",
        description: "Tek bir deploy ile yayınlayın ve analitikle hızlıca iyileştirin.",
      },
    ],
  },
  pt: {
    heading: {
      title: "Da ideia ao lançamento em três etapas",
      description: "Um fluxo prático que você pode reutilizar para cada página de produto.",
    },
    steps: [
      {
        step: "1",
        icon: <NotebookPen className="h-8 w-8" />,
        title: "Escolha o objetivo do landing",
        description: "Escolha um objetivo de lançamento: cadastro, pedido de demo ou anúncio de recurso.",
      },
      {
        step: "2",
        icon: <Workflow className="h-8 w-8" />,
        title: "Ajuste as seções",
        description:
          "Substitua textos de placeholder, ajuste calls to action e alinhe preços e mensagens de valor.",
        },
      {
        step: "3",
        icon: <Rocket className="h-8 w-8" />,
        title: "Publique e monitore",
        description: "Publique com um único deployment e use analytics para iterar rapidamente.",
      },
    ],
  },
  pl: {
    heading: {
      title: "Od pomysłu do uruchomienia w trzech krokach",
      description: "Praktyczny proces, który możesz stosować dla każdej strony produktu.",
    },
    steps: [
      {
        step: "1",
        icon: <NotebookPen className="h-8 w-8" />,
        title: "Wybierz cel landing page",
        description:
          "Wybierz cel wdrożenia: rejestracja, prośba o demo lub ogłoszenie funkcji.",
      },
      {
        step: "2",
        icon: <Workflow className="h-8 w-8" />,
        title: "Dopasuj sekcje",
        description:
          "Zmień teksty placeholderów, dopasuj CTA i komunikaty cenowe oraz produktowe.",
      },
      {
        step: "3",
        icon: <Rocket className="h-8 w-8" />,
        title: "Publikuj i monitoruj",
        description:
          "Opublikuj jednym wdrożeniem, a następnie użyj analityki do szybkiej iteracji.",
      },
    ],
  },
  vi: {
    heading: {
      title: "Từ ý tưởng đến ra mắt trong ba bước",
      description: "Một quy trình thực tế có thể tái sử dụng cho mọi trang sản phẩm.",
    },
    steps: [
      {
        step: "1",
        icon: <NotebookPen className="h-8 w-8" />,
        title: "Chọn mục tiêu landing",
        description: "Chọn mục tiêu ra mắt: đăng ký, yêu cầu demo, hoặc thông báo tính năng.",
      },
      {
        step: "2",
        icon: <Workflow className="h-8 w-8" />,
        title: "Điều chỉnh các section",
        description:
          "Thay thế nội dung placeholder, chỉnh CTA và đồng bộ giá/nhân vật nhãn hiệu.",
      },
      {
        step: "3",
        icon: <Rocket className="h-8 w-8" />,
        title: "Đăng và theo dõi",
        description: "Triển khai một lần, sau đó dùng phân tích để tối ưu nhanh chóng.",
      },
    ],
  },
  ru: {
    heading: {
      title: "От идеи до запуска за три шага",
      description: "Практичный путь, который работает для каждой страницы продукта.",
    },
    steps: [
      {
        step: "1",
        icon: <NotebookPen className="h-8 w-8" />,
        title: "Определите цель страницы",
        description: "Выберите цель запуска: заявка, регистрация, демонстрация или ознакомительная страница.",
      },
      {
        step: "2",
        icon: <Workflow className="h-8 w-8" />,
        title: "Настройте секции",
        description: "Замените заглушки, скорректируйте CTA и адаптируйте блоки под ваше предложение.",
      },
      {
        step: "3",
        icon: <Rocket className="h-8 w-8" />,
        title: "Опубликуйте и улучшайте",
        description: "Запустите через деплой и дорабатывайте страницу по результатам метрик.",
      },
    ],
  },
};

export function HowItWorksSection({ locale = "en" }: { locale?: Locale }) {
  const fallbackContent = CONTENT.en as {
    heading: { title: string; description: string };
    steps: HowItWorksStep[];
  };
  const content = CONTENT[locale] ?? fallbackContent;

  return (
    <Section id="how-it-works" className="bg-muted/50">
      <Container>
        <SectionHeading
          title={content.heading.title}
          description={content.heading.description}
        />
        <div className="flex flex-col md:flex-row items-center justify-center">
          {content.steps.map((step, index) => (
            <React.Fragment key={index}>
              <Card className="border-0 shadow-lg w-full md:w-80 mb-6 md:mb-0">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold shadow-sm mb-4 mx-auto">
                    {step.step}
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4 mx-auto">
                    {step.icon}
                  </div>
                  <CardTitle className="text-xl">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-center">
                    {step.description}
                  </CardDescription>
                </CardContent>
              </Card>
              {index < 2 && (
                <ArrowRight className="hidden md:block text-muted-foreground h-5 w-5 mx-6 flex-shrink-0" />
              )}
            </React.Fragment>
          ))}
        </div>
      </Container>
    </Section>
  );
}
