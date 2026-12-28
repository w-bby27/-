import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

export function EmptyResults({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <div className="rounded-lg border border-line bg-surface px-4 py-12 text-center">
      <p className="font-display text-xl font-semibold">{t.noResults}</p>
      <p className="mt-2 text-muted">{t.noResultsHint}</p>
    </div>
  );
}
