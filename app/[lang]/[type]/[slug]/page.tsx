import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleText } from "@/components/ArticleText";
import { Container } from "@/components/Container";
import { ContentsList } from "@/components/ContentsList";
import { DocumentDetails } from "@/components/DocumentDetails";
import { PrintButton } from "@/components/PrintButton";
import { RelatedDocuments } from "@/components/RelatedDocuments";
import { SectionTitle } from "@/components/SectionTitle";
import { StatusBadge } from "@/components/StatusBadge";
import { StatusNotice } from "@/components/StatusNotice";
import { TYPE_TEXT } from "@/components/typeStyles";
import { documents, findDocument, slugOf } from "@/lib/documents";
import { formatReference } from "@/lib/format";
import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

type Props = { params: Promise<{ lang: Lang; type: string; slug: string }> };

export const generateStaticParams = () =>
  documents.map((doc) => ({ type: doc.type, slug: slugOf(doc) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, type, slug } = await params;
  const doc = findDocument(type, slug);
  if (!doc) return {};
  return {
    title: `${formatReference(doc, lang)}: ${doc.title[lang]}`,
    description: doc.summary[lang],
  };
}

export default async function DocumentPage({ params }: Props) {
  const { lang, type, slug } = await params;
  const doc = findDocument(type, slug);
  if (!doc) notFound();
  const t = getDictionary(lang);

  return (
    <Container className="pt-8 sm:pt-10">
      <Link
        href={`/${lang}/${doc.type}`}
        className="inline-flex min-h-11 items-center text-muted underline underline-offset-4 hover:text-ink print:hidden"
      >
        {t.types[doc.type].plural}
      </Link>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <p className={`font-display text-lg font-semibold ${TYPE_TEXT[doc.type]}`}>
          {formatReference(doc, lang)}
        </p>
        <StatusBadge status={doc.status} lang={lang} />
      </div>
      <h1 className="mt-2 max-w-4xl text-3xl font-bold sm:text-4xl">{doc.title[lang]}</h1>
      <p className="mt-3 mb-5 max-w-3xl text-lg text-muted">{doc.summary[lang]}</p>
      <PrintButton label={t.print} />
      <StatusNotice doc={doc} lang={lang} />

      <div className="mt-8 grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <aside className="flex flex-col gap-8 lg:sticky lg:top-6 lg:self-start">
          <DocumentDetails doc={doc} lang={lang} />
          <ContentsList doc={doc} lang={lang} />
        </aside>
        <div>
          <SectionTitle>{t.fullText}</SectionTitle>
          <div className="mt-3 rounded-lg border border-line bg-surface print:border-0">
            {doc.articles.map((article, index) => (
              <ArticleText
                key={article.title.en}
                article={article}
                index={index}
                type={doc.type}
                lang={lang}
              />
            ))}
          </div>
          <RelatedDocuments doc={doc} lang={lang} />
        </div>
      </div>
    </Container>
  );
}
