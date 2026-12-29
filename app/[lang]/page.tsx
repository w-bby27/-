import Link from "next/link";
import { Container } from "@/components/Container";
import { DocumentList } from "@/components/DocumentList";
import { SearchBox } from "@/components/SearchBox";
import { SectionTitle } from "@/components/SectionTitle";
import { TopicList } from "@/components/TopicList";
import { TypePanel } from "@/components/TypePanel";
import { DOC_TYPES } from "@/lib/documents";
import { getDictionary } from "@/lib/i18n";
import { loadDocuments } from "@/lib/loadDocuments";
import type { Lang } from "@/lib/types";

// Rendered per request, so changes in Supabase show straight away.
export const dynamic = "force-dynamic";

export default async function HomePage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const t = getDictionary(lang);
  const documents = await loadDocuments();

  return (
    <Container>
      <section className="max-w-3xl pt-10 pb-8 sm:pt-16 sm:pb-12">
        <h1 className="text-3xl font-bold sm:text-5xl">{t.heroTitle}</h1>
        <p className="mt-4 mb-8 text-lg text-muted sm:text-xl">{t.heroText}</p>
        <SearchBox lang={lang} />
      </section>
      <div className="grid gap-4 md:grid-cols-3">
        {DOC_TYPES.map((type) => (
          <TypePanel
            key={type}
            type={type}
            count={documents.filter((doc) => doc.type === type).length}
            lang={lang}
          />
        ))}
      </div>
      <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <section>
          <div className="mb-3 flex items-center justify-between gap-4">
            <SectionTitle>{t.latest}</SectionTitle>
            <Link
              href={`/${lang}/search`}
              className="py-2 font-medium text-law underline underline-offset-4"
            >
              {t.viewAll}
            </Link>
          </div>
          <DocumentList docs={documents.slice(0, 5)} lang={lang} />
        </section>
        <section>
          <div className="mb-3 py-2">
            <SectionTitle>{t.byTopic}</SectionTitle>
          </div>
          <TopicList documents={documents} lang={lang} />
        </section>
      </div>
    </Container>
  );
}
