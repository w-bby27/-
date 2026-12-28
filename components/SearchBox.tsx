import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { Icon } from "./Icon";

/** Home page search. A plain form, so it works before scripts load. */
export function SearchBox({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const action = `/${lang}/search`;

  return (
    <div>
      <form action={action} role="search">
        <label htmlFor="home-search" className="mb-2 block font-medium">
          {t.searchLabel}
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id="home-search"
            name="q"
            type="search"
            required
            placeholder={t.searchPlaceholder}
            className="min-h-14 w-full min-w-0 flex-1 rounded-md border border-muted bg-surface px-4 text-lg placeholder:text-muted"
          />
          <button
            type="submit"
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-ink px-6 text-lg font-medium text-white hover:bg-law"
          >
            <Icon name="search" />
            {t.search}
          </button>
        </div>
      </form>
      <p className="mt-3 flex flex-wrap items-center gap-x-4">
        <span className="text-muted">{t.tryThese}</span>
        {t.examples.map((example) => (
          <Link
            key={example}
            href={`${action}?q=${encodeURIComponent(example)}`}
            className="py-2 font-medium text-law underline underline-offset-4 hover:decoration-2"
          >
            {example}
          </Link>
        ))}
      </p>
    </div>
  );
}
