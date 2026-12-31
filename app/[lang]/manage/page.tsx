import type { Metadata } from "next";
import Link from "next/link";
import { BUTTON } from "@/components/buttonStyles";
import { Container } from "@/components/Container";
import { FormMessage } from "@/components/FormMessage";
import { ManagedList } from "@/components/ManagedList";
import { PageHeading } from "@/components/PageHeading";
import { getDictionary } from "@/lib/i18n";
import { loadManaged, requireEditor } from "@/lib/loadManaged";
import type { Lang } from "@/lib/types";

type Props = {
  params: Promise<{ lang: Lang }>;
  searchParams: Promise<{ done?: string | string[] }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getDictionary((await params).lang).manage.title };
}

export default async function ManagePage({ params, searchParams }: Props) {
  await requireEditor();
  const { lang } = await params;
  const { done } = await searchParams;
  const { manage } = getDictionary(lang);
  const docs = await loadManaged();
  const message =
    done === "published"
      ? manage.donePublished
      : done === "draft"
        ? manage.doneDraft
        : done === "deleted" && manage.doneDeleted;

  return (
    <Container>
      <PageHeading title={manage.title} text={manage.text} />
      {message && (
        <div className="mb-6">
          <FormMessage look="ok" text={message} />
        </div>
      )}
      <Link href={`/${lang}/manage/new`} className={BUTTON.main}>
        {manage.add}
      </Link>
      <ManagedList title={manage.drafts} docs={docs.filter((d) => !d.is_published)} lang={lang} />
      <ManagedList title={manage.published} docs={docs.filter((d) => d.is_published)} lang={lang} />
    </Container>
  );
}
