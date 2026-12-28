import { formatNumber } from "@/lib/format";
import { getDictionary } from "@/lib/i18n";
import type { DocType, Lang } from "@/lib/types";

/** Laws and decisions have articles; circulars have clauses. */
export function articleLabel(type: DocType, index: number, lang: Lang) {
  const t = getDictionary(lang);
  return `${type === "circulars" ? t.clause : t.article} ${formatNumber(index + 1, lang)}`;
}
