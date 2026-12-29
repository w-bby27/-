"use client";

import { formatNumber } from "@/lib/format";
import { getDictionary } from "@/lib/i18n";
import { filterDocuments } from "@/lib/search";
import type { DocType, Lang, LegalDoc } from "@/lib/types";
import { DocumentList } from "./DocumentList";
import { EmptyResults } from "./EmptyResults";
import { FilterBar } from "./FilterBar";
import { useFilters } from "./useFilters";

type Props = { documents: LegalDoc[]; lang: Lang; type?: DocType };

/** Filters plus results. Without a type it covers every document. */
export function DocumentBrowser({ documents, lang, type }: Props) {
  const t = getDictionary(lang);
  const { filters, change, clear, active } = useFilters();
  const source = type ? documents.filter((doc) => doc.type === type) : documents;
  const years = [...new Set(source.map((doc) => doc.year))].sort((a, b) => b - a);
  const results = filterDocuments(source, type ? { ...filters, type: "" } : filters);

  return (
    <>
      <FilterBar lang={lang} filters={filters} years={years} showType={!type} onChange={change} />
      <div className="flex min-h-14 items-center justify-between gap-4 py-2">
        <h2 role="status" className="font-body font-medium">
          {t.results}: {formatNumber(results.length, lang)}
        </h2>
        {active && (
          <button
            type="button"
            onClick={clear}
            className="min-h-11 font-medium text-law underline underline-offset-4"
          >
            {t.clear}
          </button>
        )}
      </div>
      {results.length ? <DocumentList docs={results} lang={lang} /> : <EmptyResults lang={lang} />}
    </>
  );
}
