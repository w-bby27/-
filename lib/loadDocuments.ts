import { cache } from "react";
import { keyOf } from "./documents";
import { getSupabase } from "./supabase";
import type { DocType, Issuer, LegalDoc, RelationKind, Status, Topic } from "./types";

type DocumentRow = {
  id: number;
  type: DocType;
  number: number;
  year: number;
  topic: Topic;
  status: Status;
  issuer: Issuer;
  title_ar: string;
  title_en: string;
  summary_ar: string;
  summary_en: string;
  issued_on: string;
  effective_on: string;
  pdf_url: string | null;
  articles: { title_ar: string; title_en: string; body_ar: string; body_en: string }[];
};

type LinkRow = { from_document_id: number; kind: RelationKind; to_document_id: number };

/** Every published document, newest first. Asks Supabase once per page view. */
export const loadDocuments = cache(async (): Promise<LegalDoc[]> => {
  const supabase = await getSupabase();
  const [documents, links] = await Promise.all([
    supabase
      .from("documents")
      .select(
        `id, type, number, year, topic, status, issuer, title_ar, title_en,
        summary_ar, summary_en, issued_on, effective_on, pdf_url,
        articles (title_ar, title_en, body_ar, body_en)`,
      )
      .eq("is_published", true)
      .order("issued_on", { ascending: false })
      .order("id")
      .order("position", { referencedTable: "articles" })
      .overrideTypes<DocumentRow[], { merge: false }>(),
    supabase
      .from("document_links")
      .select("from_document_id, kind, to_document_id")
      .overrideTypes<LinkRow[], { merge: false }>(),
  ]);
  if (documents.error) throw new Error(`Could not load documents: ${documents.error.message}`);
  if (links.error) throw new Error(`Could not load links: ${links.error.message}`);

  const keys = new Map(documents.data.map((row) => [row.id, keyOf(row)]));

  return documents.data.map((row) => ({
    id: row.id,
    type: row.type,
    number: row.number,
    year: row.year,
    topic: row.topic,
    status: row.status,
    issuer: row.issuer,
    title: { ar: row.title_ar, en: row.title_en },
    summary: { ar: row.summary_ar, en: row.summary_en },
    issued: row.issued_on,
    effective: row.effective_on,
    pdf: row.pdf_url,
    articles: row.articles.map((article) => ({
      title: { ar: article.title_ar, en: article.title_en },
      body: { ar: article.body_ar, en: article.body_en },
    })),
    relations: links.data.flatMap(({ from_document_id, kind, to_document_id }) => {
      const to = keys.get(to_document_id);
      return from_document_id === row.id && to ? [{ kind, to }] : [];
    }),
  }));
});
