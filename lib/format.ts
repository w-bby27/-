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

const HIJRI_MONTHS: Record<Lang, string[]> = {
  ar: [
    "محرم",
    "صفر",
    "ربيع الأول",
    "ربيع الآخر",
    "جمادى الأولى",
    "جمادى الآخرة",
    "رجب",
    "شعبان",
    "رمضان",
    "شوال",
    "ذو القعدة",
    "ذو الحجة",
  ],
  en: [
    "Muharram",
    "Safar",
    "Rabi al-Awwal",
    "Rabi al-Thani",
    "Jumada al-Ula",
    "Jumada al-Akhirah",
    "Rajab",
    "Shaban",
    "Ramadan",
    "Shawwal",
    "Dhu al-Qadah",
    "Dhu al-Hijjah",
  ],
};

/** Umm al-Qura calendar. Month names are ours so every browser shows the same text. */
export function formatHijri(date: Date, lang: Lang, timeZone = "UTC") {
  const parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    timeZone,
  }).formatToParts(date);
  const read = (type: string) => parseInt(parts.find((part) => part.type === type)?.value ?? "", 10);
  const month = HIJRI_MONTHS[lang][read("month") - 1];
  const era = lang === "ar" ? "هـ" : "AH";
  return `${formatNumber(read("day"), lang)} ${month} ${formatNumber(read("year"), lang)} ${era}`;
}

/** Today in Kuwait, in both calendars. */
export function formatToday(lang: Lang) {
  const now = new Date();
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kuwait" }).format(now);
  return { hijri: formatHijri(now, lang, "Asia/Kuwait"), gregorian: formatDate(day, lang) };
}
