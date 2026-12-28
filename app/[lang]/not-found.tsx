"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Container } from "@/components/Container";
import { PageHeading } from "@/components/PageHeading";
import { DEFAULT_LANG, getDictionary, isLang } from "@/lib/i18n";

export default function NotFound() {
  const param = String(useParams().lang);
  const lang = isLang(param) ? param : DEFAULT_LANG;
  const t = getDictionary(lang);
  return (
    <Container>
      <PageHeading title={t.notFoundTitle} text={t.notFoundText} />
      <Link
        href={`/${lang}`}
        className="inline-flex min-h-12 items-center rounded-md bg-ink px-5 font-medium text-white hover:bg-law"
      >
        {t.backHome}
      </Link>
    </Container>
  );
}
