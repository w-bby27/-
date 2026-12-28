import { getDictionary } from "./i18n";
import type { Lang, LegalDoc } from "./types";

const LOCALE: Record<Lang, string> = {
  ar: "ar-KW-u-ca-gregory-nu-arab",
  en: "en-GB",
};

export const formatNumber = (value: number, lang: Lang) =>
  new Intl.NumberFormat(LOCALE[lang], { useGrouping: false }).format(value);

export const formatDate = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(LOCALE[lang], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));

/** "Law No. 12 of 2024" / "قانون رقم ١٢ لسنة ٢٠٢٤" */
export function formatReference(doc: Pick<LegalDoc, "type" | "number" | "year">, lang: Lang) {
  const name = getDictionary(lang).types[doc.type].single;
  const number = formatNumber(doc.number, lang);
  const year = formatNumber(doc.year, lang);
  return lang === "ar"
    ? `${name} رقم ${number} لسنة ${year}`
    : `${name} No. ${number} of ${year}`;
}
