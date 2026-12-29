import Link from "next/link";
import { keyOf, relationsOf } from "@/lib/documents";
import { formatReference } from "@/lib/format";
import { getDictionary } from "@/lib/i18n";
import type { Lang, LegalDoc } from "@/lib/types";
import { SectionTitle } from "./SectionTitle";
import { TYPE_TEXT } from "./typeStyles";

type Props = { doc: LegalDoc; documents: LegalDoc[]; lang: Lang };

export function RelatedDocuments({ doc, documents, lang }: Props) {
  const relations = relationsOf(doc, documents);
  if (!relations.length) return null;
  const t = getDictionary(lang);

  return (
    <section className="mt-10">
      <SectionTitle>{t.related}</SectionTitle>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {relations.map(({ kind, reverse, doc: other }) => (
          <li key={`${kind}-${reverse}-${keyOf(other)}`}>
            <Link
              href={`/${lang}/${keyOf(other)}`}
              className="block h-full rounded-lg border border-line bg-surface p-4 hover:border-ink"
            >
              <span className="block text-sm text-muted">
                {(reverse ? t.reverseRelations : t.relations)[kind]}
              </span>
              <span className={`block font-semibold ${TYPE_TEXT[other.type]}`}>
                {formatReference(other, lang)}
              </span>
              <span className="block">{other.title[lang]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
