import Link from "next/link";
import { documentsOfType } from "@/lib/documents";
import { formatNumber } from "@/lib/format";
import { getDictionary } from "@/lib/i18n";
import type { DocType, Lang } from "@/lib/types";
import { Icon } from "./Icon";
import { TYPE_BG } from "./typeStyles";

export function TypePanel({ type, lang }: { type: DocType; lang: Lang }) {
  const { plural, intro } = getDictionary(lang).types[type];
  return (
    <Link
      href={`/${lang}/${type}`}
      className={`group flex flex-col gap-3 rounded-lg p-6 text-white ${TYPE_BG[type]}`}
    >
      <span className="flex items-baseline justify-between gap-4">
        <span className="font-display text-2xl font-bold">{plural}</span>
        <span className="text-4xl font-medium">
          {formatNumber(documentsOfType(type).length, lang)}
        </span>
      </span>
      <span className="flex-1">{intro}</span>
      <Icon
        name="arrow"
        className="size-6 transition-[margin] group-hover:ms-2 motion-reduce:transition-none"
      />
    </Link>
  );
}
