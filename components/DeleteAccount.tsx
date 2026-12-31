"use client";

import { deleteAccount } from "@/lib/authActions";
import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { ConfirmDelete } from "./ConfirmDelete";

export function DeleteAccount({ lang }: { lang: Lang }) {
  const { auth } = getDictionary(lang);
  return (
    <ConfirmDelete
      lang={lang}
      text={{
        button: auth.deleteAccount,
        title: auth.deleteTitle,
        warning: auth.deleteText,
        confirm: auth.deleteConfirm,
      }}
      errors={auth.errors}
      action={() => deleteAccount(lang)}
    />
  );
}
