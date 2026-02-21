'use client';

import { useState, type ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n/routing";
import {
  LayoutGrid,
  BarChart3,
  Boxes,
  ShieldCheck,
  CalendarClock,
  BriefcaseBusiness,
} from "lucide-react";

interface StoryType {
  id: string;
  label: string;
  headline: string;
  description: string;
  bullets: { icon: ReactNode; text: string }[];
  icon: ReactNode;
}

const STORY_TYPES_EN: StoryType[] = [
  {
    id: "template",
    label: "Landing templates",
    headline: "Launch any product in minutes with reusable blocks.",
    description: "Swap modules by purpose, switch copy fast, and keep the brand style consistent across pages.",
    bullets: [
      {
        icon: <LayoutGrid className="h-4 w-4 text-indigo-500" />,
        text: "Pre-built section blocks for hero, proof, pricing, and support",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-cyan-500" />,
        text: "Fast publishing path for new pages and campaign pages",
      },
      {
        icon: <BriefcaseBusiness className="h-4 w-4 text-emerald-500" />,
        text: "Built-in localization and route-level SEO defaults",
      },
    ],
    icon: <LayoutGrid className="h-5 w-5" />,
  },
  {
    id: "lead",
    label: "Lead collection",
    headline: "Capture leads without custom backend work.",
    description:
      "Use simple form blocks, response automation, and clear CTA placement to move users from curiosity to contact.",
    bullets: [
      {
        icon: <ShieldCheck className="h-4 w-4 text-orange-500" />,
        text: "Ready contact funnels with clear privacy-safe messaging",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-blue-500" />,
        text: "Built-in route-based CTA strategy for each major section",
      },
      {
        icon: <Boxes className="h-4 w-4 text-rose-500" />,
        text: "Template-friendly copy blocks for A/B testing",
      },
    ],
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    id: "growth",
    label: "Growth workflow",
    headline: "Share content consistently with less friction.",
    description:
      "Keep landing content fresh with section toggles and language-specific paths that mirror your web growth strategy.",
    bullets: [
      {
        icon: <BarChart3 className="h-4 w-4 text-emerald-500" />,
        text: "SEO-ready metadata blocks for search visibility",
      },
      {
        icon: <Boxes className="h-4 w-4 text-violet-500" />,
        text: "Route catalog to keep multilingual variants organized",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-sky-500" />,
        text: "Clear section order and launch-ready landing hierarchy",
      },
    ],
    icon: <BarChart3 className="h-5 w-5" />,
  },
];

const STORY_TYPES_IT: StoryType[] = [
  {
    id: "template",
    label: "Template di landing",
    headline: "Lancia qualsiasi prodotto in pochi minuti con blocchi riutilizzabili.",
    description:
      "Scambia moduli in base agli obiettivi, aggiorna i testi rapidamente e mantieni uno stile coerente tra le pagine.",
    bullets: [
      {
        icon: <LayoutGrid className="h-4 w-4 text-indigo-500" />,
        text: "Blocchi di sezione prebuilt per hero, proof, pricing e supporto",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-cyan-500" />,
        text: "Percorso rapido di pubblicazione per pagine nuove e di campagna",
      },
      {
        icon: <BriefcaseBusiness className="h-4 w-4 text-emerald-500" />,
        text: "Localizzazione integrata e default SEO a livello di route",
      },
    ],
    icon: <LayoutGrid className="h-5 w-5" />,
  },
  {
    id: "lead",
    label: "Acquisizione lead",
    headline: "Cattura lead senza backend custom.",
    description:
      "Usa blocchi di form semplici, automazione delle risposte e CTA chiari per portare gli utenti dall'interesse al contatto.",
    bullets: [
      {
        icon: <ShieldCheck className="h-4 w-4 text-orange-500" />,
        text: "Funnel di contatto pronti con messaggistica chiara e privacy-friendly",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-blue-500" />,
        text: "Strategia CTA per percorso predefinito su ciascuna sezione principale",
      },
      {
        icon: <Boxes className="h-4 w-4 text-rose-500" />,
        text: "Blocchi di copy adatti a test A/B",
      },
    ],
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    id: "growth",
    label: "Workflow crescita",
    headline: "Condividi contenuti con meno attrito.",
    description:
      "Mantieni aggiornato il contenuto del landing con sezioni e percorsi per lingua che rispecchiano la tua strategia.",
    bullets: [
      {
        icon: <BarChart3 className="h-4 w-4 text-emerald-500" />,
        text: "Blocchi metadata pronti per SEO e visibilità in ricerca",
      },
      {
        icon: <Boxes className="h-4 w-4 text-violet-500" />,
        text: "Catalogo route per tenere organizzate le varianti multilingua",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-sky-500" />,
        text: "Ordine sezioni chiaro e gerarchia di landing pronta al lancio",
      },
    ],
    icon: <BarChart3 className="h-5 w-5" />,
  },
];

const STORY_TYPES_ES: StoryType[] = [
  {
    id: "template",
    label: "Plantillas de landing",
    headline: "Lanza cualquier producto en minutos con bloques reutilizables.",
    description: "Cambia módulos por objetivo, actualiza copys rápido y mantén la coherencia de marca entre páginas.",
    bullets: [
      {
        icon: <LayoutGrid className="h-4 w-4 text-indigo-500" />,
        text: "Bloques de sección preconstruidos para hero, pruebas, precios y soporte",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-cyan-500" />,
        text: "Ruta rápida de publicación para páginas nuevas y de campaña",
      },
      {
        icon: <BriefcaseBusiness className="h-4 w-4 text-emerald-500" />,
        text: "Localización incorporada y SEO por ruta",
      },
    ],
    icon: <LayoutGrid className="h-5 w-5" />,
  },
  {
    id: "lead",
    label: "Captura de leads",
    headline: "Captura leads sin trabajo backend personalizado.",
    description:
      "Usa bloques de formulario simples, automatización de respuestas y CTA claros para mover usuarios del interés al contacto.",
    bullets: [
      {
        icon: <ShieldCheck className="h-4 w-4 text-orange-500" />,
        text: "Embudos de contacto listos con mensajería clara y segura",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-blue-500" />,
        text: "Estrategia de CTA por ruta incorporada para cada sección principal",
      },
      {
        icon: <Boxes className="h-4 w-4 text-rose-500" />,
        text: "Bloques de copia compatibles con pruebas A/B",
      },
    ],
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    id: "growth",
    label: "Flujo de crecimiento",
    headline: "Comparte contenido con consistencia y menos fricción.",
    description:
      "Mantén el contenido del landing actualizado con módulos y rutas específicas por idioma.",
    bullets: [
      {
        icon: <BarChart3 className="h-4 w-4 text-emerald-500" />,
        text: "Bloques de metadatos listos para SEO para visibilidad en búsquedas",
      },
      {
        icon: <Boxes className="h-4 w-4 text-violet-500" />,
        text: "Catálogo de rutas para organizar variantes multilingües",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-sky-500" />,
        text: "Orden de secciones claro y jerarquía de landing lista para lanzamiento",
      },
    ],
    icon: <BarChart3 className="h-5 w-5" />,
  },
];

const STORY_TYPES_DE: StoryType[] = [
  {
    id: "template",
    label: "Landing Templates",
    headline: "Starte jedes Produkt in Minuten mit wiederverwendbaren Blöcken.",
    description: "Wechsle Module nach Zweck, passe Texte schnell an und halte den Markenstil konsistent.",
    bullets: [
      {
        icon: <LayoutGrid className="h-4 w-4 text-indigo-500" />,
        text: "Vorgefertigte Sektionen für Hero, Trust, Pricing und Support",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-cyan-500" />,
        text: "Schneller Veröffentlichungsweg für neue Seiten und Kampagnenseiten",
      },
      {
        icon: <BriefcaseBusiness className="h-4 w-4 text-emerald-500" />,
        text: "Integrierte Lokalisierung und SEO-Grundeinstellungen auf Routenebene",
      },
    ],
    icon: <LayoutGrid className="h-5 w-5" />,
  },
  {
    id: "lead",
    label: "Lead-Erfassung",
    headline: "Leads erfassen ohne eigenes Backend.",
    description:
      "Nutze einfache Formularblöcke, Antwortautomatisierung und klare CTA-Platzierung, um Nutzer von Neugier zu Kontakt zu führen.",
    bullets: [
      {
        icon: <ShieldCheck className="h-4 w-4 text-orange-500" />,
        text: "Fertige Kontakttrichter mit klarer, datenschutzkonformer Kommunikation",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-blue-500" />,
        text: "Integrierte CTA-Strategie je nach Route",
      },
      {
        icon: <Boxes className="h-4 w-4 text-rose-500" />,
        text: "Vorlagenfreundliche Abschnitte für A/B-Tests",
      },
    ],
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    id: "growth",
    label: "Wachstums-Workflow",
    headline: "Teile Inhalte konsistent mit weniger Reibung.",
    description:
      "Halte Landing-Inhalte mit Modulumschaltung und sprachspezifischen Pfaden aktuell.",
    bullets: [
      {
        icon: <BarChart3 className="h-4 w-4 text-emerald-500" />,
        text: "SEO-fähige Metadatenblöcke für bessere Sichtbarkeit",
      },
      {
        icon: <Boxes className="h-4 w-4 text-violet-500" />,
        text: "Routenkatalog zur Organisation mehrsprachiger Varianten",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-sky-500" />,
        text: "Klare Reihenfolge und hierarchische Landing-Struktur",
      },
    ],
    icon: <BarChart3 className="h-5 w-5" />,
  },
];

const STORY_TYPES_FR: StoryType[] = [
  {
    id: "template",
    label: "Modèles de landing",
    headline: "Lancez n'importe quel produit en quelques minutes avec des blocs réutilisables.",
    description: "Basculez les modules selon l'objectif, ajustez vite les textes et gardez un style de marque cohérent.",
    bullets: [
      {
        icon: <LayoutGrid className="h-4 w-4 text-indigo-500" />,
        text: "Blocs de section prêts à l’emploi pour hero, preuve, pricing et support",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-cyan-500" />,
        text: "Chemin de publication rapide pour nouvelles pages et pages de campagne",
      },
      {
        icon: <BriefcaseBusiness className="h-4 w-4 text-emerald-500" />,
        text: "Localisation intégrée et paramètres SEO au niveau des routes",
      },
    ],
    icon: <LayoutGrid className="h-5 w-5" />,
  },
  {
    id: "lead",
    label: "Collecte de leads",
    headline: "Collectez des leads sans backend sur mesure.",
    description:
      "Utilisez des blocs de formulaire simples, l'automatisation des réponses et des CTA bien placés pour transformer l'intérêt en contact.",
    bullets: [
      {
        icon: <ShieldCheck className="h-4 w-4 text-orange-500" />,
        text: "Funnels de contact prêts avec une communication claire et sécurisée",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-blue-500" />,
        text: "Stratégie CTA basée sur la route pour chaque section principale",
      },
      {
        icon: <Boxes className="h-4 w-4 text-rose-500" />,
        text: "Blocs de texte compatibles A/B",
      },
    ],
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    id: "growth",
    label: "Parcours de croissance",
    headline: "Publiez du contenu régulièrement avec moins de friction.",
    description:
      "Gardez vos landing pages fraîches avec des sections commutables et des chemins par langue.",
    bullets: [
      {
        icon: <BarChart3 className="h-4 w-4 text-emerald-500" />,
        text: "Blocs de métadonnées prêts pour le SEO",
      },
      {
        icon: <Boxes className="h-4 w-4 text-violet-500" />,
        text: "Catalogue de routes pour organiser les variantes multilingues",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-sky-500" />,
        text: "Hiérarchie claire des sections de landing prête au lancement",
      },
    ],
    icon: <BarChart3 className="h-5 w-5" />,
  },
];

const STORY_TYPES_TR: StoryType[] = [
  {
    id: "template",
    label: "Landing şablonları",
    headline: "Ücretsiz modüllerle dakikalar içinde her ürünü başlatın.",
    description: "Modülleri amaca göre değiştirin, metinleri hızlıca ayarlayın ve marka stilini her sayfada tutun.",
    bullets: [
      {
        icon: <LayoutGrid className="h-4 w-4 text-indigo-500" />,
        text: "Hero, kanıt, fiyatlandırma ve destek için hazır bölüm blokları",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-cyan-500" />,
        text: "Yeni sayfalar için hızlı yayınlama yolu",
      },
      {
        icon: <BriefcaseBusiness className="h-4 w-4 text-emerald-500" />,
        text: "Yerleşik lokalizasyon ve route bazlı SEO varsayılanları",
      },
    ],
    icon: <LayoutGrid className="h-5 w-5" />,
  },
  {
    id: "lead",
    label: "Lead toplama",
    headline: "Backend yazmadan lead alın.",
    description:
      "Basit form blokları, yanıt otomasyonu ve net CTA yerleşimiyle ilgilenenden temasa geçiş sağlayın.",
    bullets: [
      {
        icon: <ShieldCheck className="h-4 w-4 text-orange-500" />,
        text: "Gizlilik güvenli mesajlarla hazır başvuru akışları",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-blue-500" />,
        text: "Her ana bölüm için route bazlı CTA stratejisi",
      },
      {
        icon: <Boxes className="h-4 w-4 text-rose-500" />,
        text: "A/B testi için şablona uygun metin blokları",
      },
    ],
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    id: "growth",
    label: "Büyüme akışı",
    headline: "İçeriği düzenli paylaşın, daha az sürtünmeyle.",
    description:
      "Dil bazlı yollar ve bölüm açma/kapama ile landing içeriğini güncel tutun.",
    bullets: [
      {
        icon: <BarChart3 className="h-4 w-4 text-emerald-500" />,
        text: "SEO için hazır metaveri blokları",
      },
      {
        icon: <Boxes className="h-4 w-4 text-violet-500" />,
        text: "Çok dilli varyantları düzenli tutan route kataloğu",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-sky-500" />,
        text: "Net bölüm sırası ve lansmana hazır landing hiyerarşisi",
      },
    ],
    icon: <BarChart3 className="h-5 w-5" />,
  },
];

const STORY_TYPES_PT: StoryType[] = [
  {
    id: "template",
    label: "Modelos de landing",
    headline: "Lance qualquer produto em minutos com blocos reutilizáveis.",
    description: "Troque módulos por objetivo, ajuste texto rápido e mantenha o estilo da marca consistente.",
    bullets: [
      {
        icon: <LayoutGrid className="h-4 w-4 text-indigo-500" />,
        text: "Blocos de seção prontos para hero, prova, preços e suporte",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-cyan-500" />,
        text: "Caminho rápido de publicação para novas páginas e páginas de campanha",
      },
      {
        icon: <BriefcaseBusiness className="h-4 w-4 text-emerald-500" />,
        text: "Localização incorporada e padrões de SEO em nível de rota",
      },
    ],
    icon: <LayoutGrid className="h-5 w-5" />,
  },
  {
    id: "lead",
    label: "Captura de leads",
    headline: "Capture leads sem backend customizado.",
    description:
      "Use blocos de formulário simples, automação de resposta e CTA claros para levar do interesse ao contato.",
    bullets: [
      {
        icon: <ShieldCheck className="h-4 w-4 text-orange-500" />,
        text: "Funis de contato prontos com mensagens claras e seguras",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-blue-500" />,
        text: "Estratégia de CTA por rota para cada seção principal",
      },
      {
        icon: <Boxes className="h-4 w-4 text-rose-500" />,
        text: "Blocos de texto amigáveis para testes A/B",
      },
    ],
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    id: "growth",
    label: "Fluxo de crescimento",
    headline: "Compartilhe conteúdo com consistência e menos atrito.",
    description:
      "Mantenha conteúdo da landing atualizado com alternância de seções e caminhos por idioma.",
    bullets: [
      {
        icon: <BarChart3 className="h-4 w-4 text-emerald-500" />,
        text: "Blocos de metadados prontos para SEO",
      },
      {
        icon: <Boxes className="h-4 w-4 text-violet-500" />,
        text: "Catálogo de rotas para organizar variantes multilíngues",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-sky-500" />,
        text: "Ordem clara de seções e hierarquia pronta para lançamento",
      },
    ],
    icon: <BarChart3 className="h-5 w-5" />,
  },
];

const STORY_TYPES_PL: StoryType[] = [
  {
    id: "template",
    label: "Szablony stron",
    headline: "Uruchom dowolny produkt w ciągu kilku minut dzięki blokom do ponownego użytku.",
    description:
      "Zmieniaj moduły w zależności od celu, szybko aktualizuj teksty i zachowuj spójny styl marki we wszystkich stronach.",
    bullets: [
      {
        icon: <LayoutGrid className="h-4 w-4 text-indigo-500" />,
        text: "Gotowe bloki sekcji dla hero, dowodów, cen i wsparcia",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-cyan-500" />,
        text: "Szybki proces publikacji dla nowych stron i stron kampanii",
      },
      {
        icon: <BriefcaseBusiness className="h-4 w-4 text-emerald-500" />,
        text: "Zintegrowana lokalizacja i ustawienia SEO na poziomie trasy",
      },
    ],
    icon: <LayoutGrid className="h-5 w-5" />,
  },
  {
    id: "lead",
    label: "Zbieranie leadów",
    headline: "Pozyskuj leady bez pracy własnego backendu.",
    description:
      "Użyj prostych bloków formularza, automatyzacji odpowiedzi i czytelnych CTA, by przenieść użytkownika od zainteresowania do kontaktu.",
    bullets: [
      {
        icon: <ShieldCheck className="h-4 w-4 text-orange-500" />,
        text: "Gotowe leje kontaktowe z czytelną komunikacją i ochroną prywatności",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-blue-500" />,
        text: "Strategia CTA oparta na trasach dla każdej kluczowej sekcji",
      },
      {
        icon: <Boxes className="h-4 w-4 text-rose-500" />,
        text: "Bloki tekstowe przyjazne dla testów A/B",
      },
    ],
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    id: "growth",
    label: "Wzrost",
    headline: "Publikuj treści systematycznie, z mniejszą ilością tarcia.",
    description:
      "Utrzymuj świeżość landing page przez przełączanie sekcji i trasy specyficzne dla języka.",
    bullets: [
      {
        icon: <BarChart3 className="h-4 w-4 text-emerald-500" />,
        text: "Bloki metadanych gotowe dla SEO i widoczności wyszukiwarek",
      },
      {
        icon: <Boxes className="h-4 w-4 text-violet-500" />,
        text: "Katalog tras do zarządzania wielojęzycznymi wariantami",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-sky-500" />,
        text: "Przejrzysty układ sekcji i hierarchia landing page gotowa do launch",
      },
    ],
    icon: <BarChart3 className="h-5 w-5" />,
  },
];

const STORY_TYPES_VI: StoryType[] = [
  {
    id: "template",
    label: "Mẫu landing page",
    headline: "Ra mắt bất kỳ sản phẩm nào trong vài phút với block có thể tái sử dụng.",
    description:
      "Thay đổi module theo mục tiêu, cập nhật bản sao nhanh và giữ phong cách thương hiệu nhất quán trên mọi trang.",
    bullets: [
      {
        icon: <LayoutGrid className="h-4 w-4 text-indigo-500" />,
        text: "Các block section có sẵn cho hero, chứng thực, pricing và hỗ trợ",
        },
      {
        icon: <CalendarClock className="h-4 w-4 text-cyan-500" />,
        text: "Quy trình publish nhanh cho trang mới và trang campaign",
      },
      {
        icon: <BriefcaseBusiness className="h-4 w-4 text-emerald-500" />,
        text: "Local hóa và SEO theo route tích hợp sẵn",
      },
    ],
    icon: <LayoutGrid className="h-5 w-5" />,
  },
  {
    id: "lead",
    label: "Thu lead",
    headline: "Thu lead mà không cần backend tùy chỉnh.",
    description:
      "Dùng block form đơn giản, tự động phản hồi và CTA rõ ràng để chuyển người dùng từ tò mò đến liên hệ.",
    bullets: [
      {
        icon: <ShieldCheck className="h-4 w-4 text-orange-500" />,
        text: "Funnel liên hệ sẵn có với nội dung rõ ràng và an toàn",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-blue-500" />,
        text: "Chiến lược CTA theo route cho từng section chính",
      },
      {
        icon: <Boxes className="h-4 w-4 text-rose-500" />,
        text: "Block text thích hợp cho thử nghiệm A/B",
      },
    ],
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    id: "growth",
    label: "Tăng trưởng",
    headline: "Chia sẻ nội dung liên tục với ít ma sát hơn.",
    description:
      "Giữ nội dung landing luôn mới nhờ chuyển đổi section và path theo ngôn ngữ riêng.",
    bullets: [
      {
        icon: <BarChart3 className="h-4 w-4 text-emerald-500" />,
        text: "Block metadata sẵn sàng SEO để tăng độ hiển thị tìm kiếm",
      },
      {
        icon: <Boxes className="h-4 w-4 text-violet-500" />,
        text: "Catalog route để giữ các bản địa hóa theo ngôn ngữ có trật tự",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-sky-500" />,
        text: "Thứ tự section rõ ràng và cấu trúc landing sẵn sàng phát hành",
      },
    ],
    icon: <BarChart3 className="h-5 w-5" />,
  },
];

const STORY_TYPES_RU: StoryType[] = [
  {
    id: "template",
    label: "Шаблоны лендингов",
    headline: "Запускайте любой продукт за минуты за счёт переиспользуемых блоков.",
    description:
      "Меняйте блоки по целям, быстро обновляйте тексты и держите единый визуальный стиль между страницами.",
    bullets: [
      {
        icon: <LayoutGrid className="h-4 w-4 text-indigo-500" />,
        text: "Готовые блоки для hero, преимуществ, поддержки и контактов",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-cyan-500" />,
        text: "Быстрый путь публикации новых лендингов и промо-страниц",
      },
      {
        icon: <BriefcaseBusiness className="h-4 w-4 text-emerald-500" />,
        text: "Локализация и SEO-настройки из коробки",
      },
    ],
    icon: <LayoutGrid className="h-5 w-5" />,
  },
  {
    id: "lead",
    label: "Сбор лидов",
    headline: "Получайте заявки без сложной серверной разработки.",
    description:
      "Используйте готовые блоки форм, воронки переходов и понятные CTA, чтобы перевести интерес в контакт.",
    bullets: [
      {
        icon: <ShieldCheck className="h-4 w-4 text-orange-500" />,
        text: "Подготовленные блоки форм с понятной политикой конфиденциальности",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-blue-500" />,
        text: "Маршрутный подход к кнопкам: где и как пользователь делает следующий шаг",
      },
      {
        icon: <Boxes className="h-4 w-4 text-rose-500" />,
        text: "Масштабируемые копии для быстрых экспериментов",
      },
    ],
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    id: "growth",
    label: "Рост воронки",
    headline: "Публикуйте новый контент системно и без перегруза.",
    description:
      "Поддерживайте актуальность посадочных страниц через модульный порядок и локализованные пути.",
    bullets: [
      {
        icon: <BarChart3 className="h-4 w-4 text-emerald-500" />,
        text: "SEO-блоки для индексации и поискового покрытия",
      },
      {
        icon: <Boxes className="h-4 w-4 text-violet-500" />,
        text: "Каталог маршрутов для удобного управления локализациями",
      },
      {
        icon: <CalendarClock className="h-4 w-4 text-sky-500" />,
        text: "Прозрачная и понятная структура лендинга под запуск",
      },
    ],
    icon: <BarChart3 className="h-5 w-5" />,
  },
];

const SECTION_COPY: Partial<Record<Locale, { title: string; description: string }>> = {
  en: {
    title: "Ready-to-use templates for every stage",
    description:
      "Build a practical launch page that reflects your product, your pricing, and your workflow.",
  },
  es: {
    title: "Plantillas listas para usar en cada etapa",
    description:
      "Construye una página de lanzamiento práctica que refleje tu producto, precio y flujo de trabajo.",
  },
  de: {
    title: "Einsatzfertige Templates für jede Phase",
    description:
      "Erstelle eine praktische Launch-Seite, die dein Produkt, deine Preisstruktur und deinen Workflow widerspiegelt.",
  },
  fr: {
    title: "Des modèles prêts à l'emploi pour chaque étape",
    description:
      "Construisez une page de lancement pratique qui reflète votre produit, vos prix et votre workflow.",
  },
  tr: {
    title: "Her aşama için hazır kullanılabilir şablonlar",
    description:
      "Ürününüzü, fiyatlandırmanızı ve iş akışınızı yansıtan pratik bir lansman sayfası oluşturun.",
  },
  pt: {
    title: "Modelos prontos para uso em cada etapa",
    description:
      "Construa uma página de lançamento prática que reflita seu produto, preços e fluxo de trabalho.",
  },
  ru: {
    title: "Готовые шаблоны для любого этапа",
    description:
      "Соберите посадочную страницу под ваш продукт, цены и рабочий процесс за считанные минуты.",
  },
  it: {
    title: "Template pronti all'uso per ogni fase",
    description:
      "Crea una pagina di lancio pratica che rifletta prodotto, prezzi e flusso operativo.",
  },
  pl: {
    title: "Szablony gotowe do użycia na każdym etapie",
    description:
      "Zbuduj praktyczną stronę startową odzwierciedlającą Twój produkt, ceny i proces pracy.",
  },
  vi: {
    title: "Mẫu sẵn sàng sử dụng cho mọi giai đoạn",
    description:
      "Tạo trang landing thực tế phản ánh sản phẩm, mức giá và quy trình hoạt động của bạn.",
  },
};

export function StoryTypesSection({ locale = "en" }: { locale?: Locale }) {
  const storyTypesByLocale: Record<Locale, StoryType[]> = {
    en: STORY_TYPES_EN,
    es: STORY_TYPES_ES,
    de: STORY_TYPES_DE,
    fr: STORY_TYPES_FR,
    tr: STORY_TYPES_TR,
    pt: STORY_TYPES_PT,
    it: STORY_TYPES_IT,
    pl: STORY_TYPES_PL,
    vi: STORY_TYPES_VI,
    ru: STORY_TYPES_RU,
  };
  const storyTypes = storyTypesByLocale[locale] ?? STORY_TYPES_EN;
  const fallbackCopy = SECTION_COPY.en as { title: string; description: string };
  const copy = SECTION_COPY[locale] ?? fallbackCopy;

  const [activeStoryId, setActiveStoryId] = useState<string>(storyTypes[0]?.id ?? "");
  const activeStory = storyTypes.find((story) => story.id === activeStoryId) ?? storyTypes[0];

  return (
    <Section id="story-types" className="bg-muted/60">
      <Container>
        <SectionHeading
          title={copy.title}
          description={copy.description}
        />

        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[260px_1fr]">
          <div className="flex flex-col gap-3">
            {storyTypes.map((story) => {
              const isActive = story.id === activeStoryId;
              return (
                <button
                  key={story.id}
                  onClick={() => setActiveStoryId(story.id)}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition",
                    isActive
                      ? "border-primary bg-primary/10 text-primary shadow-sm"
                      : "border-border/70 bg-background/70 hover:border-primary/50 hover:bg-primary/5"
                  )}
                  type="button"
                >
                  <span className={cn("rounded-full bg-primary/10 p-2 text-primary", !isActive && "opacity-70")}>
                    {story.icon}
                  </span>
                  <span className="text-sm font-semibold">{story.label}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl border border-border bg-background p-8 shadow-xl">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground md:text-3xl">{activeStory.headline}</h3>
              <p className="text-base text-muted-foreground">{activeStory.description}</p>
              <ul className="space-y-3">
                {activeStory.bullets.map((bullet, index) => (
                  <li key={index} className="flex items-center gap-3 text-sm text-foreground">
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                      {bullet.icon}
                    </span>
                    <span>{bullet.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
