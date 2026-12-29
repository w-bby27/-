"use client";

import { useParams } from "next/navigation";
import { Container } from "@/components/Container";
import { PageHeading } from "@/components/PageHeading";
import { DEFAULT_LANG, getDictionary, isLang } from "@/lib/i18n";

/** Shown when the documents can't be loaded. */
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  const param = String(useParams().lang);
  const t = getDictionary(isLang(param) ? param : DEFAULT_LANG);
  return (
    <Container>
      <PageHeading title={t.errorTitle} text={t.errorText} />
      <button
        type="button"
        onClick={() => retry()}
        className="inline-flex min-h-12 items-center rounded-md bg-ink px-5 font-medium text-white hover:bg-law"
      >
        {t.tryAgain}
      </button>
    </Container>
  );
}
