import { toLatinDigits } from "./digits";
import { DOC_TYPES, ISSUERS, RELATION_KINDS, STATUSES, TOPICS } from "./documents";

/** What the document form holds. Everything is text until it is saved. */
export type ArticleValues = {
  title_ar: string;
  title_en: string;
  body_ar: string;
  body_en: string;
};
export type LinkValues = { kind: string; to: string };
export type DocumentFields = {
  type: string;
  number: string;
  year: string;
  topic: string;
  status: string;
  issuer: string;
  title_ar: string;
  title_en: string;
  summary_ar: string;
  summary_en: string;
  issued_on: string;
  effective_on: string;
  pdf_url: string;
};
export type DocumentValues = {
  id: number | null;
  fields: DocumentFields;
  articles: ArticleValues[];
  links: LinkValues[];
};

export type DocumentError =
  | "required"
  | "number"
  | "year"
  | "date"
  | "url"
  | "articles"
  | "check"
  | "duplicate"
  | "linked"
  | "notAllowed"
  | "missing"
  | "failed";
/** Keyed by field, such as "title_ar" or "articles.0.body_en". */
export type DocumentErrors = Record<string, DocumentError>;

export const EMPTY_ARTICLE: ArticleValues = { title_ar: "", title_en: "", body_ar: "", body_en: "" };
export const EMPTY_DOCUMENT: DocumentValues = {
  id: null,
  fields: {
    type: "laws",
    number: "",
    year: "",
    topic: "",
    status: "active",
    issuer: "",
    title_ar: "",
    title_en: "",
    summary_ar: "",
    summary_en: "",
    issued_on: "",
    effective_on: "",
    pdf_url: "",
  },
  articles: [EMPTY_ARTICLE],
  links: [],
};

const textOf = (source: unknown, name: string) => {
  const value = (source as Record<string, unknown> | null)?.[name];
  return typeof value === "string" ? value.trim() : "";
};
const listOf = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);
const keysOf = <T extends object>(value: T) => Object.keys(value) as (keyof T & string)[];

/** Copies only the known fields, because the browser can send anything. */
export function readDocument(input: DocumentValues): DocumentValues {
  const fields = { ...EMPTY_DOCUMENT.fields };
  for (const name of keysOf(fields)) fields[name] = textOf(input?.fields, name);
  fields.number = toLatinDigits(fields.number);
  fields.year = toLatinDigits(fields.year);
  return {
    id: Number.isSafeInteger(input?.id) ? input.id : null,
    fields,
    articles: listOf(input?.articles).map((article) => {
      const copy = { ...EMPTY_ARTICLE };
      for (const name of keysOf(copy)) copy[name] = textOf(article, name);
      return copy;
    }),
    links: listOf(input?.links).map((link) => ({ kind: textOf(link, "kind"), to: textOf(link, "to") })),
  };
}

export const isBlankArticle = (article: ArticleValues) =>
  keysOf(EMPTY_ARTICLE).every((name) => !article[name]);

function isDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function isWebAddress(value: string) {
  try {
    return /^https?:$/.test(new URL(value).protocol) && /^https?:\/\//i.test(value);
  } catch {
    return false;
  }
}

const whole = (value: string, min: number, max: number) =>
  /^\d{1,10}$/.test(value) && Number(value) >= min && Number(value) <= max;

/** A draft needs a type and an Arabic title. Publishing needs everything except the PDF and links. */
export function checkDocument({ fields, articles, links }: DocumentValues, publish: boolean) {
  const errors: DocumentErrors = {};
  const required = publish ? keysOf(fields).filter((name) => name !== "pdf_url") : ["title_ar" as const];
  for (const name of required) if (!fields[name]) errors[name] = "required";

  const choices = { type: DOC_TYPES, topic: TOPICS, status: STATUSES, issuer: ISSUERS };
  for (const name of keysOf(choices)) {
    const canBeEmpty = name === "topic" || name === "issuer";
    if (fields[name] ? !(choices[name] as string[]).includes(fields[name]) : !canBeEmpty) {
      errors[name] = "required";
    }
  }
  if (fields.number && !whole(fields.number, 1, 2_147_483_647)) errors.number = "number";
  if (fields.year && !whole(fields.year, 1900, 2200)) errors.year = "year";
  if (fields.issued_on && !isDate(fields.issued_on)) errors.issued_on = "date";
  if (fields.effective_on && !isDate(fields.effective_on)) errors.effective_on = "date";
  if (fields.pdf_url && !isWebAddress(fields.pdf_url)) errors.pdf_url = "url";

  articles.forEach((article, index) => {
    if (isBlankArticle(article)) return;
    for (const name of keysOf(article)) {
      if (!article[name] && (publish || name.endsWith("_ar"))) {
        errors[`articles.${index}.${name}`] = "required";
      }
    }
  });
  if (publish && articles.every(isBlankArticle)) errors.articles = "articles";

  links.forEach(({ kind, to }, index) => {
    if (!(RELATION_KINDS as string[]).includes(kind)) errors[`links.${index}.kind`] = "required";
    if (!/^\d{1,15}$/.test(to)) errors[`links.${index}.to`] = "required";
  });
  return errors;
}
