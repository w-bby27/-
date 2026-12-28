import { DOC_TYPES, STATUSES, TOPICS } from "@/lib/documents";
import { formatNumber } from "@/lib/format";
import { getDictionary } from "@/lib/i18n";
import type { Filters } from "@/lib/search";
import type { Lang } from "@/lib/types";
import { SelectField } from "./SelectField";

type Props = {
  lang: Lang;
  filters: Filters;
  years: number[];
  showType: boolean;
  onChange: (changes: Partial<Filters>) => void;
};

export function FilterBar({ lang, filters, years, showType, onChange }: Props) {
  const t = getDictionary(lang);
  return (
    <form
      role="search"
      onSubmit={(event) => event.preventDefault()}
      className={`grid grid-cols-2 gap-3 ${showType ? "lg:grid-cols-6" : "lg:grid-cols-5"}`}
    >
      <label className="col-span-2 block">
        <span className="mb-1 block text-sm font-medium">{t.searchLabel}</span>
        <input
          type="search"
          value={filters.q}
          onChange={(event) => onChange({ q: event.target.value })}
          placeholder={t.searchPlaceholder}
          className="min-h-11 w-full rounded-md border border-muted bg-surface px-3 placeholder:text-muted"
        />
      </label>
      {showType && (
        <SelectField
          label={t.type}
          value={filters.type}
          allLabel={t.allTypes}
          options={DOC_TYPES.map((type) => ({ value: type, label: t.types[type].plural }))}
          onChange={(type) => onChange({ type })}
        />
      )}
      <SelectField
        label={t.topic}
        value={filters.topic}
        allLabel={t.all}
        options={TOPICS.map((topic) => ({ value: topic, label: t.topics[topic] }))}
        onChange={(topic) => onChange({ topic })}
      />
      <SelectField
        label={t.year}
        value={filters.year}
        allLabel={t.all}
        options={years.map((year) => ({ value: String(year), label: formatNumber(year, lang) }))}
        onChange={(year) => onChange({ year })}
      />
      <SelectField
        label={t.status}
        value={filters.status}
        allLabel={t.all}
        options={STATUSES.map((status) => ({ value: status, label: t.statuses[status] }))}
        onChange={(status) => onChange({ status })}
      />
    </form>
  );
}
