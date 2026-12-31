import type { Metadata } from "next";
import { DocumentEditor } from "@/components/DocumentEditor";
import { EMPTY_DOCUMENT } from "@/lib/documentDetails";
import { getDictionary } from "@/lib/i18n";
import { requireEditor } from "@/lib/loadManaged";
import type { Lang } from "@/lib/types";

type Props = { params: Promise<{ lang: Lang }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getDictionary((await params).lang).manage.add };
}

export default async function NewDocumentPage({ params }: Props) {
  await requireEditor();
  const { lang } = await params;
  return <DocumentEditor lang={lang} values={EMPTY_DOCUMENT} published={false} />;
}
