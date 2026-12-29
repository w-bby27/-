import Link from "next/link";
import { keyOf, relationsOf } from "@/lib/documents";
import { formatReference } from "@/lib/format";
import { getDictionary } from "@/lib/i18n";
import type { Lang, LegalDoc } from "@/lib/types";
import { STATUS_STYLE } from "./typeStyles";

type Props = { doc: LegalDoc; documents: LegalDoc[]; lang: Lang };

/** Warns that a document was amended or repealed, and links to the newer one. */
export function StatusNotice({ doc, documents, lang }: Props) {
  if (doc.status === "active") return null;
  const t = getDictionary(lang);
  const repealed = doc.status === "repealed";
  const kind = repealed ? "repeals" : "amends";
  const newer = relationsOf(doc, documents).filter((r) => r.reverse && r.kind === kind);

  return (
    <div className={`mt-6 rounded-lg border-2 bg-surface p-4 ${STATUS_STYLE[doc.status]}`}>
      <p className="font-semibold">{repealed ? t.repealedNotice : t.amendedNotice}</p>
      {newer.map(({ doc: other }) => (
        <p key={keyOf(other)} className="text-ink">
          {t.reverseRelations[kind]}:{" "}
          <Link href={`/${lang}/${keyOf(other)}`} className="font-medium underline underline-offset-4">
            {formatReference(other, lang)}
          </Link>
        </p>
      ))}
    </div>
  );
}
