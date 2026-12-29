import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { DocumentBrowser } from "@/components/DocumentBrowser";
import { PageHeading } from "@/components/PageHeading";
import { isDocType } from "@/lib/documents";
import { getDictionary } from "@/lib/i18n";
import { loadDocuments } from "@/lib/loadDocuments";
import type { Lang } from "@/lib/types";

type Props = { params: Promise<{ lang: Lang; type: string }> };

// Rendered per request so a shared, filtered address opens already filtered.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, type } = await params;
  if (!isDocType(type)) return {};
  const { plural, intro } = getDictionary(lang).types[type];
  return { title: plural, description: intro };
}

export default async function TypePage({ params }: Props) {
  const { lang, type } = await params;
  if (!isDocType(type)) notFound();
  const documents = await loadDocuments();
  const { plural, intro } = getDictionary(lang).types[type];

  return (
    <Container>
      <PageHeading title={plural} text={intro} />
      <DocumentBrowser key={type} documents={documents} lang={lang} type={type} />
    </Container>
  );
}
