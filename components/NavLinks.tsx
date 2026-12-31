"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DOC_TYPES } from "@/lib/documents";
import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

type Props = { lang: Lang; canEdit: boolean; vertical?: boolean; onNavigate?: () => void };

export function NavLinks({ lang, canEdit, vertical = false, onNavigate }: Props) {
  const t = getDictionary(lang);
  const pathname = usePathname();
  const links = [
    ...DOC_TYPES.map((type) => ({ href: `/${lang}/${type}`, label: t.types[type].plural })),
    { href: `/${lang}/search`, label: t.search },
    { href: `/${lang}/guide`, label: t.guide },
    ...(canEdit ? [{ href: `/${lang}/manage`, label: t.manage.nav }] : []),
    { href: `/${lang}/profile`, label: t.auth.profile },
  ];

  return (
    <ul className={vertical ? "flex flex-col" : "flex items-center gap-1"}>
      {links.map(({ href, label }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 items-center rounded-md px-3 font-medium whitespace-nowrap hover:bg-page ${
                active ? "text-law underline decoration-2 underline-offset-8" : ""
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
