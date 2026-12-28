import { getDictionary } from "@/lib/i18n";
import type { Lang, LegalDoc } from "@/lib/types";
import { articleLabel } from "./articleLabel";
import { SectionTitle } from "./SectionTitle";

export function ContentsList({ doc, lang }: { doc: LegalDoc; lang: Lang }) {
  return (
    <nav aria-labelledby="contents" className="print:hidden">
      <SectionTitle id="contents">{getDictionary(lang).contents}</SectionTitle>
      <ul className="mt-2">
        {doc.articles.map((article, index) => (
          <li key={article.title.en}>
            <a
              href={`#article-${index + 1}`}
              className="flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
            >
              <span className="text-sm whitespace-nowrap text-muted">
                {articleLabel(doc.type, index, lang)}
              </span>
              <span className="font-medium">{article.title[lang]}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
