"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type SubmitEvent } from "react";
import { saveDocument, type SaveResult } from "@/lib/documentActions";
import {
  EMPTY_ARTICLE,
  type DocumentErrors,
  type DocumentValues,
} from "@/lib/documentDetails";
import { isDocType } from "@/lib/documents";
import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { ArticleFields } from "./ArticleFields";
import { BUTTON } from "./buttonStyles";
import { FormMessage } from "./FormMessage";
import { FormSection } from "./FormSection";
import { LinkFields } from "./LinkFields";
import { MainFields } from "./MainFields";

type Props = {
  lang: Lang;
  initial: DocumentValues;
  published: boolean;
  targets: { value: string; label: string }[];
};

/** Gives each row its own key, so removing or moving one keeps the others' text in place. */
const withKeys = <T extends object>(rows: T[]) => rows.map((row, key) => ({ ...row, key }));
const nextKey = (rows: { key: number }[]) => Math.max(-1, ...rows.map(({ key }) => key)) + 1;

export function DocumentForm({ lang, initial, published, targets }: Props) {
  const { manage, auth } = getDictionary(lang);
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [fields, setFields] = useState(initial.fields);
  const [articles, setArticles] = useState(() => withKeys(initial.articles));
  const [links, setLinks] = useState(() => withKeys(initial.links));
  const [failure, setFailure] = useState<Extract<SaveResult, { ok: false }> | null>(null);
  const [errors, setErrors] = useState<DocumentErrors>({});
  const [busy, startSaving] = useTransition();
  const errorFor = (name: string) => errors[name] && manage.errors[errors[name]];

  // After a failed save, go to the first field that needs fixing.
  useEffect(() => {
    if (!failure) return;
    const target =
      form.current?.querySelector<HTMLElement>("[aria-invalid=true]") ??
      form.current?.querySelector<HTMLElement>("[role=alert]");
    target?.focus();
    target?.scrollIntoView({ block: "center" });
  }, [failure]);

  /** Row numbers change when a row is added, moved or removed, so their old errors no longer fit. */
  const dropErrors = (prefix: string) =>
    setErrors((old) =>
      Object.fromEntries(Object.entries(old).filter(([name]) => !name.startsWith(prefix))),
    );

  function save(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const publish = (event.nativeEvent.submitter as HTMLButtonElement | null)?.value === "publish";
    startSaving(async () => {
      let result: SaveResult;
      try {
        result = await saveDocument({ id: initial.id, fields, articles, links }, publish);
      } catch {
        // Keeps the typed text on screen when the connection drops.
        result = { ok: false, error: "failed", errors: {} };
      }
      startSaving(() => {
        if (result.ok) {
          router.push(`/${lang}/manage?done=${publish ? "published" : "draft"}`);
        } else {
          setErrors(result.errors);
          setFailure(result);
        }
      });
    });
  }

  return (
    <form ref={form} onSubmit={save} noValidate className="flex flex-col gap-6">
      <MainFields
        lang={lang}
        fields={fields}
        onChange={(name, value) => {
          setFields({ ...fields, [name]: value });
          dropErrors(name);
        }}
        errorFor={errorFor}
      />

      <FormSection title={manage.articles} hint={manage.articlesHint}>
        {articles.map((article, index) => (
          <ArticleFields
            key={article.key}
            lang={lang}
            type={isDocType(fields.type) ? fields.type : "laws"}
            index={index}
            article={article}
            onChange={(name, value) => {
              setArticles(articles.map((row, i) => (i === index ? { ...row, [name]: value } : row)));
              dropErrors(`articles.${index}.${name}`);
            }}
            onRemove={() => {
              setArticles(articles.filter((_, i) => i !== index));
              dropErrors("articles");
            }}
            onMoveUp={() => {
              const rows = [...articles];
              [rows[index - 1], rows[index]] = [rows[index], rows[index - 1]];
              setArticles(rows);
              dropErrors("articles");
            }}
            errorFor={errorFor}
          />
        ))}
        {errors.articles && <FormMessage look="error" text={manage.errors[errors.articles]} />}
        <button
          type="button"
          onClick={() => {
            setArticles([...articles, { ...EMPTY_ARTICLE, key: nextKey(articles) }]);
            dropErrors("articles");
          }}
          className={`${BUTTON.plain} self-start`}
        >
          {manage.addArticle}
        </button>
      </FormSection>

      <FormSection title={manage.links} hint={manage.linksHint}>
        {links.map((link, index) => (
          <LinkFields
            key={link.key}
            lang={lang}
            index={index}
            link={link}
            targets={targets}
            onChange={(name, value) => {
              setLinks(links.map((row, i) => (i === index ? { ...row, [name]: value } : row)));
              dropErrors(`links.${index}.${name}`);
            }}
            onRemove={() => {
              setLinks(links.filter((_, i) => i !== index));
              dropErrors("links");
            }}
            errorFor={errorFor}
          />
        ))}
        <button
          type="button"
          onClick={() => {
            setLinks([...links, { kind: "explains", to: "", key: nextKey(links) }]);
          }}
          className={`${BUTTON.plain} self-start`}
        >
          {manage.addLink}
        </button>
      </FormSection>

      {failure && !busy && <FormMessage look="error" text={manage.errors[failure.error]} />}
      <div className="flex flex-wrap gap-3">
        <button type="submit" value="publish" disabled={busy} className={BUTTON.main}>
          {busy ? auth.wait : published ? manage.saveChanges : manage.publish}
        </button>
        <button type="submit" value="draft" disabled={busy} className={BUTTON.plain}>
          {published ? manage.unpublish : manage.saveDraft}
        </button>
      </div>
    </form>
  );
}
