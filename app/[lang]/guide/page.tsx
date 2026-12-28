import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { FaqItem } from "@/components/FaqItem";
import { PageHeading } from "@/components/PageHeading";
import { SectionTitle } from "@/components/SectionTitle";
import { StatusBadge } from "@/components/StatusBadge";
import { TYPE_TEXT } from "@/components/typeStyles";
import { DOC_TYPES, STATUSES } from "@/lib/documents";
import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

type Props = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getDictionary((await params).lang);
  return { title: t.guide, description: t.guideText };
}

export default async function GuidePage({ params }: Props) {
  const { lang } = await params;
  const t = getDictionary(lang);

  return (
    <Container>
      <PageHeading title={t.guideTitle} text={t.guideText} />
      <div className="flex flex-col gap-12">
        <section>
          <SectionTitle>{t.guideTypes}</SectionTitle>
          <dl className="mt-4 grid gap-8 md:grid-cols-3">
            {DOC_TYPES.map((type) => (
              <div key={type}>
                <dt className={`font-display text-2xl font-bold ${TYPE_TEXT[type]}`}>
                  {t.types[type].single}
                </dt>
                <dd className="mt-1">{t.guideTypeText[type]}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <SectionTitle>{t.guideStatus}</SectionTitle>
          <dl className="mt-4 flex flex-col gap-4">
            {STATUSES.map((status) => (
              <div key={status} className="flex flex-col items-start gap-1 sm:flex-row sm:gap-4">
                <dt className="sm:w-28">
                  <StatusBadge status={status} lang={lang} />
                </dt>
                <dd>{t.statusHelp[status]}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <SectionTitle>{t.guideFaq}</SectionTitle>
          <div className="mt-4 rounded-lg border border-line bg-surface">
            {t.faq.map(({ q, a }) => (
              <FaqItem key={q} question={q} answer={a} />
            ))}
          </div>
        </section>
      </div>
    </Container>
  );
}
