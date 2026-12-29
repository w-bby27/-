import { getDictionary, LANGS } from "./i18n";
import type { LegalDoc } from "./types";

export type Filters = { q: string; type: string; topic: string; year: string; status: string };

export const EMPTY_FILTERS: Filters = { q: "", type: "", topic: "", year: "", status: "" };

/** Makes Arabic spelling variants, digits and letter case compare as equal. */
export const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/\s*\/\s*/g, "/")
    .trim();

const cache = new WeakMap<LegalDoc, string>();

function haystack(doc: LegalDoc) {
  let text = cache.get(doc);
  if (!text) {
    text = normalize(
      [
        ` ${doc.number}/${doc.year} `,
        ...[doc.title, doc.summary].flatMap((t) => [t.ar, t.en]),
        ...LANGS.map((lang) => getDictionary(lang).issuers[doc.issuer]),
        ...doc.articles.flatMap((a) => [a.title.ar, a.title.en, a.body.ar, a.body.en]),
      ].join(" \n "),
    );
    cache.set(doc, text);
  }
  return text;
}

function matchesText(doc: LegalDoc, q: string) {
  const query = normalize(q);
  if (/^\d+\/\d+$/.test(query)) return `${doc.number}/${doc.year}`.startsWith(query);
  if (/^\d+\/?$/.test(query)) {
    const number = query.replace("/", "");
    return String(doc.number) === number || String(doc.year) === number;
  }
  return query.split(/\s+/).every((word) => haystack(doc).includes(word));
}

export const filterDocuments = (docs: LegalDoc[], filters: Filters) =>
  docs.filter(
    (doc) =>
      (!filters.type || doc.type === filters.type) &&
      (!filters.topic || doc.topic === filters.topic) &&
      (!filters.year || String(doc.year) === filters.year) &&
      (!filters.status || doc.status === filters.status) &&
      matchesText(doc, filters.q),
  );

export function readFilters(params: { get(name: string): string | null }): Filters {
  const filters = { ...EMPTY_FILTERS };
  for (const key of Object.keys(filters) as (keyof Filters)[]) filters[key] = params.get(key) ?? "";
  return filters;
}

export function writeFilters(filters: Filters) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) if (value.trim()) params.set(key, value.trim());
  return params.toString();
}
