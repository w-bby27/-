import { formatDate, formatHijri } from "@/lib/format";
import type { Lang } from "@/lib/types";

/** A document date in the Gregorian and Hijri calendars. */
export function DualDate({ iso, lang }: { iso: string; lang: Lang }) {
  return (
    <time dateTime={iso}>
      <span className="whitespace-nowrap">{formatDate(iso, lang)}</span>{" "}
      <span className="whitespace-nowrap">({formatHijri(new Date(iso), lang)})</span>
    </time>
  );
}
