import { formatDate } from "@/lib/format";
import { getDictionary } from "@/lib/i18n";
import type { Lang, LegalDoc } from "@/lib/types";
import { SectionTitle } from "./SectionTitle";

export function DocumentDetails({ doc, lang }: { doc: LegalDoc; lang: Lang }) {
  const t = getDictionary(lang);
  const rows = [
    [t.issuer, doc.issuer[lang]],
    [t.topic, t.topics[doc.topic]],
    [t.issued, formatDate(doc.issued, lang)],
    [t.effective, formatDate(doc.effective, lang)],
  ];
  return (
    <section>
      <SectionTitle>{t.details}</SectionTitle>
      <dl className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-1">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
