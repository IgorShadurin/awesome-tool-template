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
  title: `Политика конфиденциальности | ${PROJECT_NAME}`,
  description:
    `Политика конфиденциальности ${PROJECT_NAME}: как мы обрабатываем и защищаем данные в шаблонной платформе.`,
  keywords: ["политика конфиденциальности", `${PROJECT_NAME}`, "защита данных"],
  robots: {
    index: true,
    follow: true,
  },
  alternates: buildLocaleAlternates({ path: "/privacy", canonicalLocale: "ru" }),
  openGraph: {
    type: "article",
    locale: "ru_RU",
    url: toAbsoluteLocaleUrl("ru", "/privacy"),
    siteName: PROJECT_NAME,
    title: `Политика конфиденциальности ${PROJECT_NAME}`,
    description:
      `Узнайте, как ${PROJECT_NAME} защищает ваши данные и какие принципы применяются при обработке информации.`,
    images: [
      {
        url: getCanonicalOgImageUrl(),
        width: 1200,
        height: 630,
        alt: `Политика конфиденциальности ${PROJECT_NAME}`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: twitterHandle,
    creator: twitterHandle,
    title: `Политика конфиденциальности ${PROJECT_NAME}`,
    description: `Как ${PROJECT_NAME} обрабатывает и защищает ваши данные.`,
    images: [
      {
        url: getCanonicalOgImageUrl(),
        alt: `Политика конфиденциальности ${PROJECT_NAME}`,
        width: 1200,
        height: 630,
      },
    ],
  },
  other: {
    "article:section": "Legal",
    "article:author": `Команда ${PROJECT_NAME}`,
    "document:type": "Privacy Policy",
    "document:last_updated": "2026-02-10",
    language: "ru",
    "content-language": "ru",
  },
};

export default function RuPrivacyPage() {
  return (
    <PageLayout locale="ru">
      <Container className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-center">
            Политика конфиденциальности
          </h1>
          <p className="mt-4 text-muted-foreground md:text-lg text-center">Последнее обновление: 10 февраля 2026</p>

          <div className="mt-10 md:mt-16 space-y-8 prose dark:prose-invert max-w-none">
            <section>
              <h2 className="text-2xl font-semibold">Введение</h2>
              <p>
                В {PROJECT_NAME} мы серьезно относимся к защите персональных данных. Эта Политика конфиденциальности
                объясняет, какие данные мы собираем, как используем и как защищаем информацию при работе с нашим сервисом.
              </p>
              <p>
                Используя {PROJECT_NAME}, вы соглашаетесь с практиками, описанными в этой Политике конфиденциальности.
                Если вы не согласны с ними, пожалуйста, не используйте сервис.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Какие данные мы собираем</h2>
              <p>Мы можем собирать данные следующими способами:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Данные аккаунта:</strong> при регистрации мы получаем ваш email и другую информацию,
                  которую вы указываете при создании аккаунта.
                </li>
                <li>
                  <strong>Загруженные файлы:</strong> мы временно обрабатываем загруженные материалы для работы сервиса.
                  Файлы обрабатываются безопасно и удаляются после завершения обработки.
                </li>
                <li>
                  <strong>Данные использования:</strong> мы собираем сведения о том, как используется сервис:
                  используемые функции, время обработки и общие паттерны использования.
                </li>
                <li>
                  <strong>Технические данные устройства:</strong> IP-адрес, тип браузера и ОС для обеспечения безопасности
                  и стабильности работы платформы.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Как мы используем информацию</h2>
              <p>Собранные данные используются для того, чтобы:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>предоставлять и поддерживать работу сервиса;</li>
                  <li>обрабатывать ваши материалы с помощью технологий платформы;</li>
                <li>связываться с вами по вопросам аккаунта и работы сервиса;</li>
                <li>улучшать платформу и разрабатывать новые возможности;</li>
                <li>обеспечивать безопасность и целостность инфраструктуры;</li>
                <li>выполнять юридические обязательства и защищать наши права.</li>
              </ul>
            </section>

            <section>
                <h2 className="text-2xl font-semibold">Обработка загруженных файлов</h2>
                <p>Мы аккуратно относимся к вашим файлам и применяем следующие принципы:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>обработка проходит на защищенной инфраструктуре;</li>
                  <li>исходные файлы не хранятся дольше, чем это необходимо для обработки;</li>
                  <li>готовые файлы доступны ограниченное время, после чего удаляются;</li>
                  <li>контент не используется для обучения моделей без явного согласия;</li>
                  <li>ваши файлы не передаются третьим лицам для сторонних целей.</li>
                </ul>
              </section>

            <section>
              <h2 className="text-2xl font-semibold">Передача и раскрытие данных</h2>
              <p>
                Мы не продаем и не передаем персональные данные третьим лицам, кроме следующих случаев:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>при вашем явном согласии;</li>
                <li>доверенным подрядчикам, которые помогают обеспечивать работу платформы;</li>
                <li>для соблюдения требований закона или защиты прав и безопасности;</li>
                <li>в рамках корпоративной сделки (например, слияние или приобретение).</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Безопасность данных</h2>
              <p>Мы используем комплексные меры защиты:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>шифрование данных при передаче;</li>
                <li>защищенная инфраструктура и регулярные проверки;</li>
                <li>контроль доступа к пользовательским данным;</li>
                <li>внутренние процедуры и обучение команды по безопасности;</li>
                <li>мониторинг подозрительной активности.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Ваши права</h2>
              <p>Вы можете:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>запросить доступ к своим данным;</li>
                <li>исправить неточные данные;</li>
                <li>запросить удаление аккаунта и связанных данных;</li>
                <li>отказаться от маркетинговых рассылок;</li>
                <li>запросить копию данных в переносимом формате.</li>
              </ul>
              <p>
                Для реализации этих прав напишите на{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary hover:underline">
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Cookies и аналитика</h2>
              <p>
                Мы используем cookies и аналогичные технологии для корректной работы сервиса и анализа использования.
                Вы можете управлять cookies через настройки браузера.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Конфиденциальность детей</h2>
              <p>
                Сервис не предназначен для детей младше 13 лет. Мы не собираем персональные данные детей младше 13 лет
                осознанно. Если такие данные будут обнаружены, они будут удалены.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Изменения политики</h2>
              <p>
                Мы можем обновлять эту политику. О существенных изменениях сообщаем на этой странице и обновляем дату
                последнего изменения.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Контакты</h2>
              <p>Если у вас есть вопросы по Политике конфиденциальности, напишите нам:</p>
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
