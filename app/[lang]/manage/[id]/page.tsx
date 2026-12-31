import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocumentEditor } from "@/components/DocumentEditor";
import { getDictionary } from "@/lib/i18n";
import { loadDocumentValues, requireEditor } from "@/lib/loadManaged";
import type { Lang } from "@/lib/types";

type Props = { params: Promise<{ lang: Lang; id: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getDictionary((await params).lang).manage.editTitle };
}

export default async function EditDocumentPage({ params }: Props) {
  await requireEditor();
  const { lang, id } = await params;
  const saved = /^\d{1,15}$/.test(id) ? await loadDocumentValues(Number(id)) : null;
  if (!saved) notFound();
  return <DocumentEditor lang={lang} values={saved.values} published={saved.published} />;
}
