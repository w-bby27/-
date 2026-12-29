import type { ReactNode } from "react";
import { getDictionary } from "@/lib/i18n";
import type { Lang, LegalDoc } from "@/lib/types";
import { DualDate } from "./DualDate";
import { SectionTitle } from "./SectionTitle";

export function DocumentDetails({ doc, lang }: { doc: LegalDoc; lang: Lang }) {
  const t = getDictionary(lang);
  const rows: [string, ReactNode][] = [
    [t.issuer, t.issuers[doc.issuer]],
    [t.topic, t.topics[doc.topic]],
    [t.issued, <DualDate key="issued" iso={doc.issued} lang={lang} />],
    [t.effective, <DualDate key="effective" iso={doc.effective} lang={lang} />],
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
