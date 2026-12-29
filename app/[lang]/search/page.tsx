import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { DocumentBrowser } from "@/components/DocumentBrowser";
import { PageHeading } from "@/components/PageHeading";
import { getDictionary } from "@/lib/i18n";
import { loadDocuments } from "@/lib/loadDocuments";
import type { Lang } from "@/lib/types";

type Props = { params: Promise<{ lang: Lang }> };

// Rendered per request so a shared search opens with its results.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getDictionary((await params).lang).search };
}

export default async function SearchPage({ params }: Props) {
  const { lang } = await params;
  const t = getDictionary(lang);
  const documents = await loadDocuments();
  return (
    <Container>
      <PageHeading title={t.searchTitle} text={t.searchText} />
      <DocumentBrowser documents={documents} lang={lang} />
    </Container>
  );
}
