import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, LayoutTemplate, SearchCheck, Workflow, ShieldCheck, BarChart3, Smartphone } from "lucide-react";
import type { Locale } from "@/lib/i18n/routing";

interface Feature {
  icon: React.ReactNode;
  iconWrapClassName?: string;
  iconClassName?: string;
  title: string;
  description: string;
}

const CONTENT: Partial<
  Record<Locale, { heading: { title: string; description: string }; features: Feature[] }>
> = {
  en: {
    heading: {
      title: "Everything you need for a production landing",
      description: "A complete starter for teams that need launch-ready web presence fast.",
    },
    features: [
      {
        icon: <LayoutTemplate className="h-6 w-6" />,
        title: "Reusable section system",
        description: "A library of reusable blocks you can mix and match for new campaigns and pages.",
      },
      {
        icon: <Globe className="h-6 w-6" />,
        title: "Localization-first routing",
        description: "Built-in multi-language routing that keeps URLs and metadata consistent across regions.",
      },
      {
        icon: <SearchCheck className="h-6 w-6" />,
        title: "Search visibility",
        description: "Canonical metadata, alternate language tags, and route-aware sitemaps for indexing confidence.",
      },
      {
        icon: <Workflow className="h-6 w-6" />,
        title: "Template variants",
        description: "Preconfigured content patterns for landing, product detail, privacy, terms, and contact pages.",
      },
      {
        icon: <BarChart3 className="h-6 w-6" />,
        title: "Operational clarity",
        description: "Clear structure for announcements, FAQ, lead capture, and launch updates.",
      },
      {
        icon: <Smartphone className="h-6 w-6" />,
        title: "Download-ready assets",
        description: "Landing-ready placeholders and icons that are easy to replace with your brand assets.",
      },
    ],
  },
  it: {
    heading: {
      title: "Tutto quello che serve per un landing page da produzione",
      description: "Un template completo per team che devono presentare rapidamente una presenza web pronta al lancio.",
    },
    features: [
      {
        icon: <LayoutTemplate className="h-6 w-6" />,
        title: "Sistema di sezioni riutilizzabili",
        description: "Una libreria di blocchi riutilizzabili che puoi combinare per nuove campagne e pagine.",
      },
      {
        icon: <Globe className="h-6 w-6" />,
        title: "Routing con priorità alla localizzazione",
        description: "Routing multilingue integrato che mantiene URL e metadati coerenti tra regioni.",
      },
      {
        icon: <SearchCheck className="h-6 w-6" />,
        title: "Visibilità nei motori di ricerca",
        description:
          "Metadati canonici, tag lingua alternativa e sitemap per route per una migliore indicizzazione.",
      },
      {
        icon: <Workflow className="h-6 w-6" />,
        title: "Varianti di template",
        description: "Schemi di contenuto preconfigurati per landing, dettaglio prodotto, privacy, termini e contatto.",
      },
      {
        icon: <BarChart3 className="h-6 w-6" />,
        title: "Struttura operativa chiara",
        description: "Struttura netta per annunci, FAQ, raccolta lead e aggiornamenti di lancio.",
      },
      {
        icon: <Smartphone className="h-6 w-6" />,
        title: "Asset pronti per il download",
        description:
          "Placeholder e icone pronti per il lancio, facilmente sostituibili con i tuoi asset di brand.",
      },
    ],
  },
  es: {
    heading: {
      title: "Todo lo que necesitas para un landing de producción",
      description: "Un starter completo para equipos que necesitan presencia web lista para lanzar rápido.",
    },
    features: [
      {
        icon: <LayoutTemplate className="h-6 w-6" />,
        title: "Sistema de secciones reutilizable",
        description: "Una librería de bloques reutilizables para combinar en nuevas campañas y páginas.",
      },
      {
        icon: <Globe className="h-6 w-6" />,
        title: "Enrutamiento primero en idiomas",
        description: "Enrutamiento multilingüe integrado que mantiene URLs y metadatos coherentes entre regiones.",
      },
      {
        icon: <SearchCheck className="h-6 w-6" />,
        title: "Visibilidad en buscadores",
        description: "Metadatos canónicos, tags de idioma alterno y sitemaps por ruta para indexación confiable.",
      },
      {
        icon: <Workflow className="h-6 w-6" />,
        title: "Variantes de plantilla",
        description: "Plantillas de contenido preconfiguradas para landing, producto, privacidad, términos y contacto.",
      },
      {
        icon: <BarChart3 className="h-6 w-6" />,
        title: "Claridad operativa",
        description: "Estructura clara para anuncios, FAQ, captura de leads y actualizaciones de lanzamiento.",
      },
      {
        icon: <Smartphone className="h-6 w-6" />,
        title: "Assets listos para descargar",
        description: "Marcadores visuales y iconos listos para despliegue, fáciles de sustituir por tu marca.",
      },
    ],
  },
  de: {
    heading: {
      title: "Alles, was du für eine produktionsreife Landingpage brauchst",
      description: "Ein vollständiger Starter für Teams, die schnell eine launch-fähige Webpräsenz benötigen.",
    },
    features: [
      {
        icon: <LayoutTemplate className="h-6 w-6" />,
        title: "Wiederverwendbare Abschnittssystematik",
        description:
          "Eine Bibliothek wiederverwendbarer Blöcke, die du für Kampagnen und neue Seiten kombinieren kannst.",
      },
      {
        icon: <Globe className="h-6 w-6" />,
        title: "Lokalisierung zuerst",
        description:
          "Integriertes mehrsprachiges Routing, das URLs und Metadaten regionsübergreifend konsistent hält.",
      },
      {
        icon: <SearchCheck className="h-6 w-6" />,
        title: "Sichtbarkeit in der Suche",
        description:
          "Kanonische Metadaten, alternate-language-Tags und routebewusste Sitemaps für sichere Indexierung.",
      },
      {
        icon: <Workflow className="h-6 w-6" />,
        title: "Template-Varianten",
        description:
          "Vorkonfigurierte Inhaltsmuster für Landing, Produktdetail, Datenschutz, AGB und Kontakt.",
      },
      {
        icon: <BarChart3 className="h-6 w-6" />,
        title: "Operative Klarheit",
        description:
          "Klare Struktur für Ankündigungen, FAQ, Lead-Erfassung und Launch-Updates.",
      },
      {
        icon: <Smartphone className="h-6 w-6" />,
        title: "Download-fähige Assets",
        description:
          "Launch-bereite Platzhalter und Icons, die sich leicht gegen deine Markenassets austauschen lassen.",
      },
    ],
  },
  fr: {
    heading: {
      title: "Tout ce qu'il faut pour une landing de production",
      description:
        "Un starter complet pour les équipes qui ont besoin d'une présence web prête au lancement rapidement.",
    },
    features: [
      {
        icon: <LayoutTemplate className="h-6 w-6" />,
        title: "Système de sections réutilisable",
        description:
          "Une bibliothèque de blocs réutilisables à assembler pour de nouvelles campagnes et pages.",
      },
      {
        icon: <Globe className="h-6 w-6" />,
        title: "Routage centré sur la localisation",
        description:
          "Routage multilingue intégré qui garde URLs et métadonnées cohérentes entre régions.",
      },
      {
        icon: <SearchCheck className="h-6 w-6" />,
        title: "Visibilité recherche",
        description:
          "Métadonnées canoniques, balises de langue alternatives et sitemaps aware des routes pour une indexation fiable.",
      },
      {
        icon: <Workflow className="h-6 w-6" />,
        title: "Variantes de template",
        description:
          "Patterns de contenu préconfigurés pour landing, détail produit, confidentialité, conditions et contact.",
      },
      {
        icon: <BarChart3 className="h-6 w-6" />,
        title: "Clarté opérationnelle",
        description:
          "Structure claire pour annonces, FAQ, capture de leads et mises à jour de lancement.",
      },
      {
        icon: <Smartphone className="h-6 w-6" />,
        title: "Assets prêts à télécharger",
        description:
          "Placeholders prêts pour le lancement et icônes faciles à remplacer par votre identité visuelle.",
      },
    ],
  },
  tr: {
    heading: {
      title: "Üretim landing sayfası için gereken her şey",
      description: "Hızla lansman hazır web varlığına ihtiyaç duyan ekipler için tam bir başlangıç kiti.",
    },
    features: [
      {
        icon: <LayoutTemplate className="h-6 w-6" />,
        title: "Yeniden kullanılabilir bölüm sistemi",
        description:
          "Yeni kampanya ve sayfalar için karıştırıp eşleştirebileceğin yeniden kullanılabilir bloklar kütüphanesi.",
      },
      {
        icon: <Globe className="h-6 w-6" />,
        title: "Önce yerelleştirme yönlendirmesi",
        description:
          "Bölgesel tutarlılığı koruyan yerleşik çok dilli yönlendirme ile URL ve metadata uyumu.",
      },
      {
        icon: <SearchCheck className="h-6 w-6" />,
        title: "Arama görünürlüğü",
        description:
          "Kanonik metadata, alternatif dil etiketleri ve route-aware sitemap ile güvenli indeksleme.",
      },
      {
        icon: <Workflow className="h-6 w-6" />,
        title: "Şablon varyasyonları",
        description:
          "Landing, ürün detayı, gizlilik, koşullar ve iletişim için ön yapılandırılmış içerik desenleri.",
      },
      {
        icon: <BarChart3 className="h-6 w-6" />,
        title: "Operasyonel netlik",
        description:
          "Duyurular, SSS, lead toplama ve lansman güncellemeleri için net bir yapı.",
      },
      {
        icon: <Smartphone className="h-6 w-6" />,
        title: "İndirime hazır varlıklar",
        description:
          "Markanıza uygun şekilde kolayca değiştirilebilen, lansman için hazır yer tutucular ve ikonlar.",
      },
    ],
  },
  pt: {
    heading: {
      title: "Tudo o que você precisa para uma landing de produção",
      description: "Um pacote inicial completo para equipes que precisam de presença web pronta para lançamento rápido.",
    },
    features: [
      {
        icon: <LayoutTemplate className="h-6 w-6" />,
        title: "Sistema de seções reutilizável",
        description: "Uma biblioteca de blocos reutilizáveis que você pode combinar para novas campanhas e páginas.",
      },
      {
        icon: <Globe className="h-6 w-6" />,
        title: "Roteamento primeiro em idioma",
        description:
          "Roteamento multilingue integrado que mantém URLs e metadados consistentes entre regiões.",
      },
      {
        icon: <SearchCheck className="h-6 w-6" />,
        title: "Visibilidade em busca",
        description:
          "Metadados canônicos, tags de idioma alternativo e sitemaps conscientes de rota para indexação confiável.",
      },
      {
        icon: <Workflow className="h-6 w-6" />,
        title: "Variantes de template",
        description:
          "Modelos de conteúdo pré-configurados para landing, produto, privacidade, termos e contato.",
      },
      {
        icon: <BarChart3 className="h-6 w-6" />,
        title: "Clareza operacional",
        description:
          "Estrutura clara para anúncios, FAQ, captura de leads e atualizações de lançamento.",
      },
      {
        icon: <Smartphone className="h-6 w-6" />,
        title: "Assets prontos para download",
        description:
          "Placeholders e ícones prontos para lançamento, fáceis de substituir pelos ativos da sua marca.",
      },
    ],
  },
  pl: {
    heading: {
      title: "To wszystko, czego potrzebujesz do strony produkcyjnej",
      description:
        "Kompletny start dla zespołów, które potrzebują szybkiej, gotowej do wdrożenia obecności w sieci.",
    },
    features: [
      {
        icon: <LayoutTemplate className="h-6 w-6" />,
        title: "Modułowy system sekcji",
        description: "Biblioteka powtarzalnych bloków, które możesz łączyć dla kampanii i stron.",
      },
      {
        icon: <Globe className="h-6 w-6" />,
        title: "Routing z priorytetem lokalizacji",
        description: "Wbudowana wielojęzyczna nawigacja zachowuje spójne URL-e i metadane w regionach.",
      },
      {
        icon: <SearchCheck className="h-6 w-6" />,
        title: "Widoczność w wyszukiwarkach",
        description:
          "Metadane canonical, alternatywne tagi językowe i mapy witryny uwzględniające trasy.",
      },
      {
        icon: <Workflow className="h-6 w-6" />,
        title: "Warianty szablonu",
        description:
          "Gotowe wzorce treści dla landingów, szczegółów produktu, zasad prywatności, warunków i kontaktu.",
      },
      {
        icon: <BarChart3 className="h-6 w-6" />,
        title: "Przejrzysta organizacja",
        description: "Czytelna struktura ogłoszeń, FAQ, zbierania leadów i aktualizacji po starcie.",
      },
      {
        icon: <Smartphone className="h-6 w-6" />,
        title: "Zasoby gotowe do pobrania",
        description: "Gotowe do publikacji placeholdery i ikony łatwe do podmiany na materiały Twojej marki.",
      },
    ],
  },
  vi: {
    heading: {
      title: "Mọi thứ bạn cần cho một landing page bản production",
      description: "Một bộ khởi động đầy đủ cho các team cần một sự hiện diện web sẵn sàng ra mắt nhanh.",
    },
    features: [
      {
        icon: <LayoutTemplate className="h-6 w-6" />,
        title: "Hệ thống section có thể tái sử dụng",
        description: "Thư viện block có thể tái sử dụng để phối hợp cho các chiến dịch và trang mới.",
      },
      {
        icon: <Globe className="h-6 w-6" />,
        title: "Định tuyến ưu tiên bản địa hóa",
        description:
          "Định tuyến đa ngôn ngữ tích hợp giúp URL và metadata nhất quán trên các khu vực.",
      },
      {
        icon: <SearchCheck className="h-6 w-6" />,
        title: "Khả năng hiển thị tìm kiếm",
        description:
          "Metadata chuẩn canonical, thẻ ngôn ngữ thay thế và bản đồ trang theo route để tăng độ tin cậy index.",
      },
      {
        icon: <Workflow className="h-6 w-6" />,
        title: "Biến thể template",
        description:
          "Mẫu nội dung cấu hình sẵn cho landing, chi tiết sản phẩm, quyền riêng tư, điều khoản và liên hệ.",
      },
      {
        icon: <BarChart3 className="h-6 w-6" />,
        title: "Rõ ràng vận hành",
        description: "Cấu trúc rõ ràng cho thông báo, FAQ, thu thập lead và cập nhật sau khi ra mắt.",
      },
      {
        icon: <Smartphone className="h-6 w-6" />,
        title: "Tài nguyên sẵn sàng tải",
        description: "Placeholder và icon dùng cho launch, dễ thay thế bằng tài sản thương hiệu của bạn.",
      },
    ],
  },
  ru: {
    heading: {
      title: "Всё, что нужно для рабочего лендинга",
      description: "Готовый стартовый набор для команды, которая запускает веб-инструмент быстро.",
    },
    features: [
      {
        icon: <LayoutTemplate className="h-6 w-6" />,
        iconWrapClassName:
          "bg-[linear-gradient(145deg,#fef3c7_0%,#facc15_50%,#f59e0b_100%)]",
        iconClassName: "text-amber-950",
        title: "Модульная структура",
        description: "Библиотека переиспользуемых блоков для быстрого запуска новых страниц и лендингов.",
      },
      {
        icon: <Globe className="h-6 w-6" />,
        iconWrapClassName:
          "bg-[linear-gradient(145deg,#ddd6fe_0%,#a78bfa_55%,#6366f1_100%)]",
        iconClassName: "text-indigo-950",
        title: "Локализация сначала",
        description: "Маршрутизация для нескольких языков с единым контентом и корректными метаданными.",
      },
      {
        icon: <SearchCheck className="h-6 w-6" />,
        iconWrapClassName:
          "bg-[linear-gradient(145deg,#bae6fd_0%,#22d3ee_50%,#0ea5e9_100%)]",
        iconClassName: "text-cyan-950",
        title: "SEO-приоритет",
        description: "Alternate-language, canonical и sitemap-структура для более понятной индексации.",
      },
      {
        icon: <Workflow className="h-6 w-6" />,
        iconWrapClassName:
          "bg-[linear-gradient(145deg,#bbf7d0_0%,#34d399_50%,#16a34a_100%)]",
        iconClassName: "text-emerald-950",
        title: "Готовые шаблоны страниц",
        description: "Подготовленные блоки для landing, продукта, страницы контактов, политик и т.д.",
      },
      {
        icon: <BarChart3 className="h-6 w-6" />,
        iconWrapClassName:
          "bg-[linear-gradient(145deg,#dbeafe_0%,#60a5fa_55%,#2563eb_100%)]",
        iconClassName: "text-blue-950",
        title: "Операционная прозрачность",
        description: "Четкая структура для новостей, FAQ, формы лидогенерации и запусков.",
      },
      {
        icon: <ShieldCheck className="h-6 w-6" />,
        iconWrapClassName:
          "bg-[linear-gradient(145deg,#fde68a_0%,#fb923c_55%,#f43f5e_100%)]",
        iconClassName: "text-rose-950",
        title: "Готовность к релизу",
        description: "Тестовая версия изображений, заглушки и кнопки для быстрой подстановки под бренд.",
      },
    ],
  },
};

export function FeaturesSection({ locale = "en" }: { locale?: Locale }) {
  const fallbackContent = CONTENT.en as {
    heading: { title: string; description: string };
    features: Feature[];
  };
  const content = CONTENT[locale] ?? fallbackContent;
  const isRu = locale === "ru";

  return (
    <Section id="features" className="bg-muted/50">
      <Container>
        <SectionHeading
          title={content.heading.title}
          description={content.heading.description}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                {isRu ? (
                  <div
                    className={`relative mb-4 flex h-14 w-14 items-center justify-center rounded-2xl shadow-[0_10px_26px_-16px_rgba(0,0,0,0.45)] ring-1 ring-black/10 ${feature.iconWrapClassName ?? "bg-primary/10"}`}
                  >
                    <span className={`relative ${feature.iconClassName ?? "text-primary"}`}>{feature.icon}</span>
                  </div>
                ) : (
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {feature.icon}
                  </div>
                )}
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
