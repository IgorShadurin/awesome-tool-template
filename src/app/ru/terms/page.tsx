import { Container } from "@/components/ui/container";
import { PageLayout } from "@/components/page-layout";
import { buildLocaleAlternates } from "@/lib/i18n/metadata";
import { toAbsoluteLocaleUrl } from "@/lib/i18n/routing";
import type { Metadata } from "next";
import { PROJECT_NAME, getCanonicalOgImageUrl } from "@/config/branding";
import { getSupportEmail } from "@/config/contacts";
import { getSeoAnalyticsConfig } from "@/lib/seo/analytics";

const SUPPORT_EMAIL = getSupportEmail();
const ANALYTICS = getSeoAnalyticsConfig();
const twitterHandle = ANALYTICS.twitterHandle;

export const metadata: Metadata = {
  title: `Условия использования | ${PROJECT_NAME}`,
  description: `Условия использования ${PROJECT_NAME}. Правила работы с платформой и основные ограничения сервиса.`,
  keywords: ["условия использования", `${PROJECT_NAME}`, "пользовательское соглашение"],
  robots: {
    index: true,
    follow: true,
  },
  alternates: buildLocaleAlternates({ path: "/terms", canonicalLocale: "ru" }),
  openGraph: {
    type: "article",
    locale: "ru_RU",
    url: toAbsoluteLocaleUrl("ru", "/terms"),
    siteName: PROJECT_NAME,
    title: `Условия использования ${PROJECT_NAME}`,
    description: `Ознакомьтесь с условиями и правилами использования платформы ${PROJECT_NAME}.`,
    images: [
      {
        url: getCanonicalOgImageUrl(),
        width: 1200,
        height: 630,
        alt: `Условия использования ${PROJECT_NAME}`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: twitterHandle,
    creator: twitterHandle,
    title: `Условия использования ${PROJECT_NAME}`,
    description: `Правила и условия работы с сервисом ${PROJECT_NAME}.`,
    images: [
      {
        url: getCanonicalOgImageUrl(),
        alt: `Условия использования ${PROJECT_NAME}`,
        width: 1200,
        height: 630,
      },
    ],
  },
  other: {
    "article:section": "Legal",
    "article:author": `Команда ${PROJECT_NAME}`,
    "document:type": "Terms of Service",
    "document:last_updated": "2026-02-10",
    language: "ru",
    "content-language": "ru",
  },
};

export default function RuTermsPage() {
  return (
    <PageLayout locale="ru">
      <Container className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-center">
            Условия использования
          </h1>
          <p className="mt-4 text-muted-foreground md:text-lg text-center">Последнее обновление: 10 февраля 2026</p>

          <div className="mt-10 md:mt-16 space-y-8 prose dark:prose-invert max-w-none">
            <section>
              <h2 className="text-2xl font-semibold">Принятие условий</h2>
              <p>
                Используя {PROJECT_NAME} (далее - «Сервис»), вы принимаете условия настоящего соглашения.
                Если вы не согласны с этими условиями, пожалуйста, не используйте Сервис.
              </p>
            </section>

            <section>
                <h2 className="text-2xl font-semibold">Описание сервиса</h2>
                <p>
                {PROJECT_NAME} - это шаблонная платформа для запуска лендингов и веб-продуктов.
                Сервис помогает создавать маркетинговые страницы, локализованные тексты и настраиваемые модули под разные языки.
                </p>
              </section>

            <section>
              <h2 className="text-2xl font-semibold">Аккаунт пользователя</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>При регистрации необходимо указывать корректные и полные данные;</li>
                <li>Вы отвечаете за сохранность данных для входа в аккаунт;</li>
                <li>Вы несете ответственность за все действия в рамках вашего аккаунта;</li>
                <li>Вы обязаны сообщить о несанкционированном доступе к аккаунту;</li>
                <li>Мы можем приостановить или удалить аккаунт при нарушении условий.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Допустимое использование</h2>
              <p>Используя {PROJECT_NAME}, вы соглашаетесь не:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>загружать незаконный, вредоносный или оскорбительный контент;</li>
                <li>загружать материалы, нарушающие права интеллектуальной собственности;</li>
                <li>загружать файлы с вирусами или вредоносным кодом;</li>
                <li>использовать сервис для создания контента, разжигающего ненависть или дискриминацию;</li>
                <li>пытаться взломать сервис или обойти механизмы безопасности;</li>
                <li>использовать неавторизованные автоматические способы доступа к сервису;</li>
                <li>передавать доступ к аккаунту третьим лицам.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Контент и интеллектуальная собственность</h2>
              <p>
                <strong>Ваш контент:</strong> вы сохраняете права на исходные материалы. Загружая контент,
                вы предоставляете нам ограниченную лицензию на обработку материалов в рамках работы сервиса.
              </p>
              <p>
                <strong>Результаты обработки:</strong> вы владеете созданными материалами, но технологии,
                алгоритмы и интерфейс платформы являются собственностью {PROJECT_NAME}.
              </p>
              <p>
                <strong>Наш контент:</strong> брендинг, программные компоненты и технологии {PROJECT_NAME} защищены
                законодательством об интеллектуальной собственности.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Оплата и биллинг</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Подписка может оплачиваться заранее по выбранному тарифному периоду;</li>
                <li>Оплаты не возвращаются, кроме случаев, предусмотренных законом;</li>
                <li>Мы можем менять цены, уведомив пользователей заранее;</li>
                <li>При неоплате доступ к сервису может быть ограничен;</li>
                <li>Пользователь самостоятельно отвечает за применимые налоги и сборы.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Доступность сервиса</h2>
              <p>
                Мы стремимся обеспечивать стабильную работу, но не гарантируем полностью непрерывный доступ.
                Возможны технические работы, обновления и временные ограничения.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Конфиденциальность и данные</h2>
              <p>
                Порядок обработки персональных данных регулируется нашей Политикой конфиденциальности,
                которая является частью настоящих Условий использования.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Ограничение ответственности</h2>
              <p>
                <strong>Оговорка о сервисе:</strong> сервис {PROJECT_NAME} предоставляется «как есть» без гарантий
                соответствия всем вашим индивидуальным задачам.
              </p>
              <p>
                <strong>Ограничение ответственности:</strong> {PROJECT_NAME} не несет ответственность за косвенные,
                случайные или сопутствующие убытки, возникшие в результате использования сервиса.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Прекращение использования</h2>
              <p>Соглашение может быть прекращено любой стороной. После прекращения:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>доступ к сервису может быть остановлен;</li>
                <li>данные могут быть удалены в соответствии с политикой хранения;</li>
                <li>неоплаченные суммы остаются подлежащими оплате.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Изменения условий</h2>
              <p>
                Мы можем обновлять условия в любое время. При существенных изменениях уведомление
                публикуется в сервисе или направляется по email. Дальнейшее использование означает
                согласие с обновленной редакцией.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Применимое право</h2>
              <p>
                Настоящие условия регулируются применимым законодательством. Споры подлежат разрешению
                в порядке, предусмотренном действующим правом.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Контакты</h2>
              <p>По вопросам, связанным с Условиями использования, свяжитесь с нами:</p>
              <p>
                Email:{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary hover:underline">
                  {SUPPORT_EMAIL}
                </a>
              </p>
            </section>
          </div>
        </div>
      </Container>
    </PageLayout>
  );
}
