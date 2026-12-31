import type { DocumentFields } from "@/lib/documentDetails";
import { DOC_TYPES, ISSUERS, STATUSES, TOPICS } from "@/lib/documents";
import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { ChoiceField } from "./ChoiceField";
import { FormSection } from "./FormSection";
import { ValueField } from "./ValueField";

type Props = {
  lang: Lang;
  fields: DocumentFields;
  onChange: (name: keyof DocumentFields, value: string) => void;
  errorFor: (name: string) => string | undefined;
};

/** Type, number, dates, titles and summaries. */
export function MainFields({ lang, fields, onChange, errorFor }: Props) {
  const t = getDictionary(lang);
  const { manage } = t;
  const bind = (name: keyof DocumentFields) => ({
    id: name,
    value: fields[name],
    onChange: (value: string) => onChange(name, value),
    error: errorFor(name),
  });
  const choices = <T extends string>(values: T[], labelOf: (value: T) => string) =>
    values.map((value) => ({ value, label: labelOf(value) }));

  return (
    <FormSection title={manage.basics} hint={manage.draftHint}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <ChoiceField
          {...bind("type")}
          label={t.type}
          options={choices(DOC_TYPES, (type) => t.types[type].single)}
        />
        <ValueField {...bind("number")} label={manage.number} kind="number" />
        <ValueField {...bind("year")} label={t.year} kind="number" />
        <ChoiceField
          {...bind("issuer")}
          label={t.issuer}
          emptyLabel={manage.choose}
          options={choices(ISSUERS, (issuer) => t.issuers[issuer])}
        />
        <ChoiceField
          {...bind("topic")}
          label={t.topic}
          emptyLabel={manage.choose}
          options={choices(TOPICS, (topic) => t.topics[topic])}
        />
        <ChoiceField
          {...bind("status")}
          label={t.status}
          options={choices(STATUSES, (status) => t.statuses[status])}
        />
        <ValueField {...bind("issued_on")} label={t.issued} kind="date" />
        <ValueField {...bind("effective_on")} label={t.effective} kind="date" />
        <ValueField {...bind("pdf_url")} label={manage.pdf} kind="url" hint={manage.pdfHint} />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <ValueField
          {...bind("title_ar")}
          label={`${manage.docTitle} ${manage.inArabic}`}
          textLang="ar"
        />
        <ValueField
          {...bind("title_en")}
          label={`${manage.docTitle} ${manage.inEnglish}`}
          textLang="en"
        />
        <ValueField
          {...bind("summary_ar")}
          label={`${manage.summary} ${manage.inArabic}`}
          kind="area"
          textLang="ar"
        />
        <ValueField
          {...bind("summary_en")}
          label={`${manage.summary} ${manage.inEnglish}`}
          kind="area"
          textLang="en"
        />
      </div>
    </FormSection>
  );
}
