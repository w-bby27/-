"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { isAuthPath } from "@/lib/authPaths";
import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { Container } from "./Container";
import { Icon } from "./Icon";
import { LanguageSwitch } from "./LanguageSwitch";
import { NavLinks } from "./NavLinks";

type Props = { lang: Lang; canEdit: boolean };

export function SiteHeader({ lang, canEdit }: Props) {
  const t = getDictionary(lang);
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  // Before signing in there is nowhere else to go, so the links are left out.
  const showNav = !isAuthPath(usePathname());

  return (
    <header className="border-b border-line bg-surface print:hidden">
      <Container className="flex min-h-18 items-center gap-2 py-3">
        <Link
          href={`/${lang}`}
          onClick={close}
          className="me-auto flex min-h-11 items-center gap-2 font-display text-lg font-bold text-law"
        >
          <Icon name="document" className="size-7" />
          {t.siteName}
        </Link>
        {showNav && (
          <nav aria-label={t.mainNav} className="hidden lg:block">
            <NavLinks lang={lang} canEdit={canEdit} />
          </nav>
        )}
        <LanguageSwitch lang={lang} />
        {showNav && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t.menu}
            onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center rounded-md border border-line lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        )}
      </Container>
      {showNav && (
        <nav
          id="mobile-menu"
          aria-label={t.mainNav}
          hidden={!open}
          className="border-t border-line lg:hidden"
        >
          <Container className="py-2">
            <NavLinks lang={lang} canEdit={canEdit} vertical onNavigate={close} />
          </Container>
        </nav>
      )}
    </header>
  );
}
