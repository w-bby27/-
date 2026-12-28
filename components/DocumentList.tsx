import type { Lang, LegalDoc } from "@/lib/types";
import { keyOf } from "@/lib/documents";
import { DocumentRow } from "./DocumentRow";

export function DocumentList({ docs, lang }: { docs: LegalDoc[]; lang: Lang }) {
  return (
    <ul className="overflow-hidden rounded-lg border border-line bg-surface">
      {docs.map((doc) => (
        <DocumentRow key={keyOf(doc)} doc={doc} lang={lang} />
      ))}
    </ul>
  );
}
