"use client";

import { usePathname } from "next/navigation";
import { LANG_COOKIE } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

/** Opens the same page, with the same filters, in the other language. */
export function LanguageSwitch({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const other: Lang = lang === "ar" ? "en" : "ar";
  const href = pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${other}`);

  return (
    <a
      href={href}
      lang={other}
      hrefLang={other}
      onClick={(event) => {
        document.cookie = `${LANG_COOKIE}=${other}; path=/; max-age=31536000; samesite=lax`;
        event.currentTarget.href = href + window.location.search + window.location.hash;
      }}
      className="inline-flex min-h-11 items-center rounded-md border border-line px-4 font-medium hover:border-law hover:text-law"
    >
      {other === "ar" ? "العربية" : "English"}
    </a>
  );
}
