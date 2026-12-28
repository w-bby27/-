import { getDictionary } from "@/lib/i18n";
import type { Lang, Status } from "@/lib/types";
import { STATUS_STYLE } from "./typeStyles";

export function StatusBadge({ status, lang }: { status: Status; lang: Lang }) {
  return (
    <span
      className={`inline-block rounded border bg-surface px-2 py-0.5 text-sm font-medium whitespace-nowrap ${STATUS_STYLE[status]}`}
    >
      {getDictionary(lang).statuses[status]}
    </span>
  );
}
