import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import type { Locale } from "@/lib/i18n/routing";

const FAQS: Partial<Record<Locale, { question: string; answer: string }[]>> = {
  en: [
    {
      question: "How quickly can I launch a new landing page?",
      answer:
        "You can start with one page in a few minutes and add more routes as your marketing plan grows.",
    },
    {
      question: "Can I use custom images and fonts?",
      answer:
        "Yes. All image and icon assets are placeholders and can be replaced with your brand files.",
    },
    {
      question: "Is localization set up already?",
      answer:
        "Yes. Route-level locale support is preconfigured and ready for EN/RU and extension.",
    },
    {
      question: "What is included in the template bundle?",
      answer:
        "Reusable sections, SEO metadata defaults, routing helpers, locale switcher, and sample documentation-ready pages.",
    },
  ],
  it: [
    {
      question: "Con quale velocità posso lanciare una nuova landing page?",
      answer:
        "Puoi partire con una pagina in pochi minuti e aggiungere altre route man mano che cresce il piano marketing.",
    },
    {
      question: "Posso usare immagini e font personalizzati?",
      answer:
        "Sì. Tutte le immagini e le icone sono segnaposto e possono essere sostituite con i file del tuo brand.",
    },
    {
      question: "La localizzazione è già configurata?",
      answer:
        "Sì. Il supporto alla localizzazione per route è preconfigurato e pronto per EN/RU con possibilità di espansione.",
    },
    {
      question: "Cosa include il pacchetto template?",
      answer:
        "Sezioni riutilizzabili, impostazioni SEO predefinite, helper di routing, switcher lingua e pagine di esempio pronte per la documentazione.",
    },
  ],
  es: [
    {
      question: "¿Qué tan rápido puedo lanzar una nueva landing page?",
      answer:
        "Puedes empezar con una página en pocos minutos y añadir más rutas a medida que crece tu plan de marketing.",
    },
    {
      question: "¿Puedo usar imágenes y fuentes personalizadas?",
      answer:
        "Sí. Todos los recursos de imagen y los íconos son marcadores de posición y se pueden reemplazar con tus archivos de marca.",
    },
    {
      question: "¿La localización ya está configurada?",
      answer:
        "Sí. El soporte de idioma por ruta está preconfigurado y listo para EN/RU y expansión a otros idiomas.",
    },
    {
      question: "¿Qué incluye el paquete del template?",
      answer:
        "Secciones reutilizables, metadatos SEO predeterminados, helpers de enrutamiento, selector de idioma y páginas listas para documentación.",
    },
  ],
  de: [
    {
      question: "Wie schnell kann ich eine neue Landing Page starten?",
      answer:
        "Du kannst mit einer Seite in wenigen Minuten beginnen und weitere Routen hinzufügen, wenn dein Marketingplan wächst.",
    },
    {
      question: "Kann ich eigene Bilder und Schriftarten verwenden?",
      answer:
        "Ja. Alle Bild- und Icon-Assets sind Platzhalter und können durch deine Markendateien ersetzt werden.",
    },
    {
      question: "Ist die Lokalisierung bereits eingerichtet?",
      answer:
        "Ja. Die sprachbasierte Routenunterstützung ist vorkonfiguriert und bereit für EN/RU sowie Erweiterungen.",
    },
    {
      question: "Was ist im Template enthalten?",
      answer:
        "Wiederverwendbare Abschnitte, SEO-Metadaten-Defaults, Routing-Hilfen, Sprachumschalter und dokumentationsbereite Seiten.",
    },
  ],
  fr: [
    {
      question: "À quelle vitesse puis-je lancer une nouvelle landing page ?",
      answer:
        "Vous pouvez démarrer avec une page en quelques minutes et ajouter plus de routes à mesure que votre plan marketing se développe.",
    },
    {
      question: "Puis-je utiliser des images et des polices personnalisées ?",
      answer:
        "Oui. Tous les assets image et les icônes sont des placeholders et peuvent être remplacés par vos fichiers de marque.",
    },
    {
      question: "La localisation est-elle déjà configurée ?",
      answer:
        "Oui. Le support de la langue par route est préconfiguré et prêt pour EN/RU ainsi que pour l’extension.",
    },
    {
      question: "Que contient le package de template ?",
      answer:
        "Sections réutilisables, valeurs par défaut de métadonnées SEO, assistants de routage, sélecteur de langue et pages prêtes pour la documentation.",
    },
  ],
  tr: [
    {
      question: "Yeni bir açılış sayfasını ne kadar hızlı başlatabilirim?",
      answer:
        "Pazarlama planınız büyüdükçe birkaç dakikada bir sayfayla başlayıp yeni rotalar ekleyebilirsiniz.",
    },
    {
      question: "Özel görseller ve yazı tipleri kullanabilir miyim?",
      answer:
        "Evet. Tüm görsel ve ikon varlıkları yer tutucu olarak gelir ve marka dosyalarınızla değiştirilebilir.",
    },
    {
      question: "Yerelleştirme zaten kurulu mu?",
      answer:
        "Evet. Yol bazlı dil desteği önceden yapılandırılmıştır ve EN/RU dahil diğer diller için genişlemeye hazırdır.",
    },
    {
      question: "Template paketine neler dahildir?",
      answer:
        "Yeniden kullanılabilir bölümler, SEO metadata varsayılanları, yönlendirme yardımcıları, dil değiştirme ve dokümantasyon için hazır örnek sayfalar.",
    },
  ],
  pt: [
    {
      question: "Quão rápido posso lançar uma nova landing page?",
      answer:
        "Você pode começar com uma página em poucos minutos e adicionar mais rotas conforme o plano de marketing cresce.",
    },
    {
      question: "Posso usar imagens e fontes personalizadas?",
      answer:
        "Sim. Todos os ativos de imagem e ícones são placeholders e podem ser substituídos pelos seus arquivos de marca.",
    },
    {
      question: "A localiz̧ação já está configurada?",
      answer:
        "Sim. O suporte de idioma por rota já está pré-configurado e pronto para EN/RU e expansão.",
    },
    {
      question: "O que está incluído no pacote do template?",
      answer:
        "Seções reutilizáveis, metadados SEO padrão, helpers de roteamento, alternador de idioma e páginas prontas para documentação.",
    },
  ],
  pl: [
    {
      question: "Jak szybko mogę uruchomić nową stronę landing?",
      answer:
        "Możesz zacząć od jednej strony w kilka minut i dodawać kolejne ścieżki w miarę rozwoju planu marketingowego.",
    },
    {
      question: "Czy mogę używać niestandardowych obrazów i czcionek?",
      answer:
        "Tak. Wszystkie obrazy i ikony to placeholdery i można je zastąpić plikami Twojej marki.",
    },
    {
      question: "Czy lokalizacja jest już skonfigurowana?",
      answer:
        "Tak. Obsługa języka na poziomie tras jest prekonfigurowana i gotowa dla EN/RU oraz dalszej rozbudowy.",
    },
    {
      question: "Co zawiera pakiet template?",
      answer:
        "Sekcje do wielokrotnego użycia, domyślne metadane SEO, helpery routingu, przełącznik języka i strony gotowe do dokumentacji.",
    },
  ],
  vi: [
    {
      question: "Tôi có thể ra mắt một landing page mới nhanh bao nhiêu?",
      answer:
        "Bạn có thể bắt đầu với một trang trong vài phút và thêm thêm route khi kế hoạch marketing mở rộng.",
    },
    {
      question: "Tôi có thể dùng ảnh và phông chữ tùy chỉnh không?",
      answer:
        "Có. Tất cả hình ảnh và icon đều là placeholder và có thể thay thế bằng asset thương hiệu của bạn.",
    },
    {
      question: "Cài đặt bản địa hóa đã có sẵn chưa?",
      answer: "Có. Hỗ trợ ngôn ngữ theo route đã được cấu hình trước và sẵn sàng mở rộng.",
    },
    {
      question: "Template bao gồm gì?",
      answer:
        "Các section tái sử dụng, cài đặt SEO mặc định, helper định tuyến, chuyển đổi ngôn ngữ và trang mẫu sẵn cho tài liệu.",
    },
  ],
  ru: [
    {
      question: "Как быстро добавить новую страницу?",
      answer: "Новая страница собирается из готовых блоков за несколько минут и публикуется через общий деплой.",
    },
    {
      question: "Можно ли заменить все заглушки своими материалами?",
      answer: "Да. Здесь нет жёстких привязок к шаблонным медиа — все изображения, иконки и тексты редактируемые.",
    },
    {
      question: "Нужны ли новые ключи локализации?",
      answer: "Если добавляете новый язык, достаточно указать список локалей и базовые строки в конфиге.",
    },
    {
      question: "Что уже включено в шаблон?",
      answer: "Переиспользуемые секции, SEO-настройки, маршрутизацию по локалям, переключатель языка и стартовый каркас страниц.",
    },
  ],
};

const HEADINGS: Partial<Record<Locale, { title: string; description: string }>> = {
  en: {
    title: "FAQ",
    description: "Everything you need to know before launching your first product landing page.",
  },
  es: {
    title: "Preguntas frecuentes",
    description:
      "Todo lo que necesitas saber antes de lanzar tu primera landing page de producto.",
  },
  de: {
    title: "Häufige Fragen",
    description:
      "Alles, was du wissen musst, bevor du deine erste Produkt-Landingpage startest.",
  },
  fr: {
    title: "FAQ",
    description:
      "Tout ce que vous devez savoir avant de lancer votre première landing page produit.",
  },
  tr: {
    title: "SSS",
    description:
      "İlk ürün landing sayfanızı yayına almadan önce bilmeniz gereken her şey.",
  },
  pt: {
    title: "Perguntas frequentes",
    description:
      "Tudo o que você precisa saber antes de lançar sua primeira landing page de produto.",
  },
  ru: {
    title: "Вопросы и ответы",
    description: "Ключевые вопросы перед запуском первого посадочного лендинга.",
  },
  it: {
    title: "Domande frequenti",
    description: "Tutto quello che devi sapere prima di lanciare la tua prima landing page.",
  },
  pl: {
    title: "FAQ",
    description:
      "Wszystko, co trzeba wiedzieć przed uruchomieniem pierwszej strony landing produktu.",
  },
  vi: {
    title: "Câu hỏi thường gặp",
    description:
      "Những điều cần biết trước khi ra mắt landing page sản phẩm đầu tiên.",
  },
};

/**
 * FAQ section addressing top questions and objections.
 */
export function FAQSection({ locale = "en" }: { locale?: Locale }) {
  const fallbackFaqs = FAQS.en ?? [];
  const fallbackHeading = HEADINGS.en ?? { title: "", description: "" };
  const faqs = FAQS[locale] ?? fallbackFaqs;
  const heading = HEADINGS[locale] ?? fallbackHeading;

  return (
    <Section id="faq">
      <Container>
        <SectionHeading
          title={heading.title}
          description={heading.description}
        />
        <div className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-2xl border border-border/70 bg-background/80 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-foreground">{faq.question}</h3>
              <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
