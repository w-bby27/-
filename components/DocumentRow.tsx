import Link from "next/link";
import { keyOf } from "@/lib/documents";
import { formatDate } from "@/lib/format";
import { getDictionary } from "@/lib/i18n";
import type { Lang, LegalDoc } from "@/lib/types";
import { ReferenceNumber } from "./ReferenceNumber";
import { StatusBadge } from "./StatusBadge";

export function DocumentRow({ doc, lang }: { doc: LegalDoc; lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <li className="group relative flex flex-col gap-2 border-b border-line p-4 last:border-b-0 hover:bg-page/60 sm:flex-row sm:gap-5 sm:p-5">
      <ReferenceNumber doc={doc} lang={lang} />
      <div className="min-w-0 flex-1">
        <h3 className="text-lg font-semibold">
          <Link
            href={`/${lang}/${keyOf(doc)}`}
            className="underline-offset-4 group-hover:underline after:absolute after:inset-0"
          >
            {doc.title[lang]}
          </Link>
        </h3>
        <p className="mt-1 text-muted">{doc.summary[lang]}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
          <StatusBadge status={doc.status} lang={lang} />
          <span>{t.topics[doc.topic]}</span>
          <time dateTime={doc.issued}>{formatDate(doc.issued, lang)}</time>
        </div>
      </div>
    </li>
  );
}
