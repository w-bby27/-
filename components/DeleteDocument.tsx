"use client";

import { deleteDocument } from "@/lib/documentActions";
import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { ConfirmDelete } from "./ConfirmDelete";

export function DeleteDocument({ id, lang }: { id: number; lang: Lang }) {
  const { manage } = getDictionary(lang);
  return (
    <ConfirmDelete
      lang={lang}
      text={{
        button: manage.delete,
        title: manage.deleteTitle,
        warning: manage.deleteText,
        confirm: manage.deleteConfirm,
      }}
      errors={manage.errors}
      action={() => deleteDocument(lang, id)}
    />
  );
}
