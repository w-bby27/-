import { notFound } from "next/navigation";
import { cache } from "react";
import { EMPTY_DOCUMENT, type DocumentFields, type DocumentValues } from "./documentDetails";
import { loadProfile } from "./loadProfile";
import { getAccount, getSupabase } from "./supabase";
import type { DocType, RelationKind } from "./types";

/** A document as editors see it. A draft can miss everything but its type and Arabic title. */
export type ManagedDocument = {
  id: number;
  type: DocType;
  number: number | null;
  year: number | null;
  title_ar: string;
  title_en: string | null;
  is_published: boolean;
};

/** Decides whether to show the editing links. The database makes the real decision. */
export async function isEditor() {
  if (!(await getAccount())) return false;
  try {
    return Boolean((await loadProfile())?.can_edit);
  } catch {
    return false;
  }
}

/** Shows "page not found" to everyone who isn't an editor. */
export async function requireEditor() {
  if (!(await loadProfile())?.can_edit) notFound();
}

/** Every document, drafts first, then the newest. */
export const loadManaged = cache(async (): Promise<ManagedDocument[]> => {
  const { data, error } = await (await getSupabase())
    .from("documents")
    .select("id, type, number, year, title_ar, title_en, is_published")
    .order("is_published")
    .order("issued_on", { ascending: false, nullsFirst: true })
    .order("id", { ascending: false })
    .overrideTypes<ManagedDocument[], { merge: false }>();
  if (error) throw new Error(`Could not load documents: ${error.message}`);
  return data;
});

type Nullable<T> = { [K in keyof T]: string | number | null };
type SavedDocument = Nullable<DocumentFields> & {
  is_published: boolean;
  articles: { title_ar: string; title_en: string | null; body_ar: string; body_en: string | null }[];
  document_links: { kind: RelationKind; to_document_id: number }[];
};

/** One document, ready for the form, or null when there is none. */
export async function loadDocumentValues(
  id: number,
): Promise<{ values: DocumentValues; published: boolean } | null> {
  const names = Object.keys(EMPTY_DOCUMENT.fields) as (keyof DocumentFields)[];
  const { data, error } = await (await getSupabase())
    .from("documents")
    .select(
      `${names.join(", ")}, is_published, articles (title_ar, title_en, body_ar, body_en),
      document_links!document_links_from_document_id_fkey (kind, to_document_id)`,
    )
    .eq("id", id)
    .order("position", { referencedTable: "articles" })
    .maybeSingle()
    .overrideTypes<SavedDocument, { merge: false }>();
  if (error) throw new Error(`Could not load the document: ${error.message}`);
  if (!data) return null;

  const fields = { ...EMPTY_DOCUMENT.fields };
  for (const name of names) fields[name] = String(data[name] ?? "");
  return {
    published: data.is_published,
    values: {
      id,
      fields,
      articles: data.articles.map((article) => ({
        ...article,
        title_en: article.title_en ?? "",
        body_en: article.body_en ?? "",
      })),
      links: data.document_links.map((link) => ({ kind: link.kind, to: String(link.to_document_id) })),
    },
  };
}
