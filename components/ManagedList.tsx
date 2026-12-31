import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import type { ManagedDocument } from "@/lib/loadManaged";
import type { Lang } from "@/lib/types";
import { managedReference, managedTitle } from "./managedLabel";
import { SectionTitle } from "./SectionTitle";
import { TYPE_TEXT } from "./typeStyles";

type Props = { title: string; docs: ManagedDocument[]; lang: Lang };

/** Drafts or published documents. Each row opens its edit page. */
export function ManagedList({ title, docs, lang }: Props) {
  const { manage } = getDictionary(lang);
  if (!docs.length) return null;
  return (
    <section className="mt-10">
      <SectionTitle>{title}</SectionTitle>
      <ul className="mt-3 overflow-hidden rounded-lg border border-line bg-surface">
        {docs.map((doc) => (
          <li
            key={doc.id}
            className="group relative flex items-center gap-4 border-b border-line p-4 last:border-b-0 hover:bg-page/60 sm:p-5"
          >
            <div className="min-w-0 flex-1">
              <p className={`text-sm font-medium ${TYPE_TEXT[doc.type]}`}>
                {managedReference(doc, lang)}
              </p>
              <h3 className="font-semibold wrap-anywhere">
                <Link
                  href={`/${lang}/manage/${doc.id}`}
                  className="underline-offset-4 group-hover:underline after:absolute after:inset-0"
                >
                  <bdi>{managedTitle(doc, lang)}</bdi>
                </Link>
              </h3>
            </div>
            <span aria-hidden="true" className="font-medium text-law">
              {manage.edit}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
