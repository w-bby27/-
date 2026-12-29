import Link from "next/link";
import { TOPICS } from "@/lib/documents";
import { formatNumber } from "@/lib/format";
import { getDictionary } from "@/lib/i18n";
import type { Lang, LegalDoc } from "@/lib/types";

export function TopicList({ documents, lang }: { documents: LegalDoc[]; lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <ul className="divide-y divide-line border-y border-line">
      {TOPICS.map((topic) => (
        <li key={topic}>
          <Link
            href={`/${lang}/search?topic=${topic}`}
            className="flex min-h-12 items-center justify-between gap-4 py-2 font-medium hover:text-law hover:underline"
          >
            {t.topics[topic]}
            <span className="text-muted">
              {formatNumber(documents.filter((doc) => doc.topic === topic).length, lang)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
