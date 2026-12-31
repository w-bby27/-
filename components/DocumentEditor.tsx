import Link from "next/link";
import type { DocumentValues } from "@/lib/documentDetails";
import { getDictionary } from "@/lib/i18n";
import { loadManaged } from "@/lib/loadManaged";
import type { Lang } from "@/lib/types";
import { Container } from "./Container";
import { DeleteDocument } from "./DeleteDocument";
import { DocumentForm } from "./DocumentForm";
import { managedReference, managedTitle } from "./managedLabel";
import { PageHeading } from "./PageHeading";

type Props = { lang: Lang; values: DocumentValues; published: boolean };

/** The screen shared by adding and editing a document. */
export async function DocumentEditor({ lang, values, published }: Props) {
  const { manage } = getDictionary(lang);
  const targets = (await loadManaged())
    .filter((doc) => doc.id !== values.id)
    .map((doc) => ({
      value: String(doc.id),
      label: `${managedReference(doc, lang)}: ${managedTitle(doc, lang)}`,
    }));
  const isNew = values.id === null;

  return (
    <Container className="pt-8 sm:pt-10">
      <Link
        href={`/${lang}/manage`}
        className="inline-flex min-h-11 items-center text-muted underline underline-offset-4 hover:text-ink"
      >
        {manage.title}
      </Link>
      <div className="-mt-10">
        <PageHeading
          title={isNew ? manage.add : manage.editTitle}
          text={isNew ? manage.addText : manage.editText}
        />
      </div>
      <DocumentForm lang={lang} initial={values} published={published} targets={targets} />
      {values.id !== null && (
        <div className="mt-10 border-t border-line pt-6">
          <DeleteDocument id={values.id} lang={lang} />
        </div>
      )}
    </Container>
  );
}
