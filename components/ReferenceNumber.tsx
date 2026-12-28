import { formatNumber } from "@/lib/format";
import { getDictionary } from "@/lib/i18n";
import type { Lang, LegalDoc } from "@/lib/types";
import { TYPE_TEXT } from "./typeStyles";

/** The register entry: type, number and year. */
export function ReferenceNumber({ doc, lang }: { doc: LegalDoc; lang: Lang }) {
  return (
    <p
      className={`flex items-baseline gap-2 sm:w-24 sm:shrink-0 sm:flex-col sm:gap-0 ${TYPE_TEXT[doc.type]}`}
    >
      <span className="text-sm font-medium">{getDictionary(lang).types[doc.type].single}</span>
      <span className="text-3xl leading-snug font-semibold">{formatNumber(doc.number, lang)}</span>
      <span className="text-sm">{formatNumber(doc.year, lang)}</span>
    </p>
  );
}
