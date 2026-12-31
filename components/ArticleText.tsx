import type { Article, DocType, Lang } from "@/lib/types";
import { articleLabel } from "./articleLabel";
import { TYPE_TEXT } from "./typeStyles";

type Props = { article: Article; index: number; type: DocType; lang: Lang };

export function ArticleText({ article, index, type, lang }: Props) {
  return (
    <section
      id={`article-${index + 1}`}
      className="border-b border-line p-5 last:border-b-0 sm:p-8 print:break-inside-avoid print:px-0"
    >
      <h3 className="text-xl font-semibold">
        <span className={`block text-sm font-medium ${TYPE_TEXT[type]}`}>
          {articleLabel(type, index, lang)}
        </span>
        {article.title[lang]}
      </h3>
      <p className="mt-2 max-w-[65ch] text-lg leading-loose whitespace-pre-line">{article.body[lang]}</p>
    </section>
  );
}
