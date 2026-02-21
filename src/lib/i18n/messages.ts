import { type Locale } from "./config";
import en from "@/i18n/messages/en.json";
import es from "@/i18n/messages/es.json";
import pt from "@/i18n/messages/pt.json";
import fr from "@/i18n/messages/fr.json";
import de from "@/i18n/messages/de.json";
import it from "@/i18n/messages/it.json";
import tr from "@/i18n/messages/tr.json";
import pl from "@/i18n/messages/pl.json";
import vi from "@/i18n/messages/vi.json";
import ru from "@/i18n/messages/ru.json";

type MessageMap = typeof en;
type MessagePath = string;

export const messages = {
  en,
  es,
  pt,
  fr,
  de,
  it,
  tr,
  pl,
  vi,
  ru,
} as const satisfies Record<Locale, MessageMap>;

export const FALLBACK_MESSAGES = en;

function resolvePath(obj: Record<string, any>, path: MessagePath): unknown {
  return path.split(".").reduce((value, segment) => value?.[segment], obj);
}

function formatMessage(message: string, values: Record<string, string>) {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{{${key}}}`, value),
    message,
  );
}

export function t(locale: Locale, path: MessagePath, values: Record<string, string> = {}): string {
  const messagesForLocale = messages[locale] ?? FALLBACK_MESSAGES;
  const value = resolvePath(messagesForLocale, path) ?? resolvePath(FALLBACK_MESSAGES, path);
  if (typeof value !== "string") {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`Missing i18n key: ${locale}:${path}`);
    }
    return path;
  }

  if (Object.keys(values).length === 0) {
    return value;
  }

  return formatMessage(value, values);
}
