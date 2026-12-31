import { formatReference } from "@/lib/format";
import { getDictionary } from "@/lib/i18n";
import type { ManagedDocument } from "@/lib/loadManaged";
import type { Lang } from "@/lib/types";

/** "Law No. 12 of 2024", or "Law · No number" for an unfinished draft. */
export function managedReference({ type, number, year }: ManagedDocument, lang: Lang) {
  const t = getDictionary(lang);
  return number && year
    ? formatReference({ type, number, year }, lang)
    : `${t.types[type].single} · ${t.manage.noNumber}`;
}

/** Drafts may not have an English title yet. */
export const managedTitle = (doc: ManagedDocument, lang: Lang) =>
  (lang === "en" && doc.title_en) || doc.title_ar;
