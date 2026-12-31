"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  checkDocument,
  isBlankArticle,
  readDocument,
  type DocumentError,
  type DocumentErrors,
  type DocumentValues,
} from "./documentDetails";
import { DEFAULT_LANG, isLang } from "./i18n";
import { getSupabase } from "./supabase";

export type SaveResult = { ok: true } | { ok: false; error: DocumentError; errors: DocumentErrors };

/** Turns the database's error codes into messages we can translate. */
function errorOf(code: string): DocumentError {
  switch (code) {
    case "23505":
      return "duplicate";
    case "23503":
      return "linked";
    case "23514":
      return "check";
    case "42501":
      return "notAllowed";
    case "P0002":
      return "missing";
    default:
      return "failed";
  }
}

export async function saveDocument(input: DocumentValues, publish: boolean): Promise<SaveResult> {
  const values = readDocument(input);
  const errors = checkDocument(values, publish === true);
  if (Object.keys(errors).length) return { ok: false, error: "check", errors };

  // Empty boxes are saved as "nothing yet".
  const orNull = (fields: object) =>
    Object.fromEntries(Object.entries(fields).map(([name, value]) => [name, value || null]));
  const links = new Map(values.links.map((link) => [`${link.kind} ${Number(link.to)}`, link]));

  const { error } = await (await getSupabase()).rpc("save_document", {
    document: { ...orNull(values.fields), id: values.id, is_published: publish === true },
    article_list: values.articles.filter((article) => !isBlankArticle(article)).map(orNull),
    link_list: [...links.values()],
  });
  if (error) {
    const reason = errorOf(error.code);
    return {
      ok: false,
      // A link can only fail here when the other document was just deleted.
      error: reason === "linked" ? "missing" : reason,
      errors: reason === "duplicate" ? { number: "duplicate" } : {},
    };
  }
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function deleteDocument(lang: string, id: number): Promise<{ error?: DocumentError }> {
  const { data, error } = await (await getSupabase())
    .from("documents")
    .delete()
    .eq("id", Number(id))
    .select("id");
  if (error) return { error: errorOf(error.code) };
  if (!data.length) return { error: "missing" };
  revalidatePath("/", "layout");
  redirect(`/${isLang(lang) ? lang : DEFAULT_LANG}/manage?done=deleted`);
}
