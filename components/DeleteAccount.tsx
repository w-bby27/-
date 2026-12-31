"use client";

import { useActionState, useRef } from "react";
import { deleteAccount } from "@/lib/authActions";
import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { FormMessage } from "./FormMessage";
import { SubmitButton } from "./SubmitButton";

/** Asks once more before the account is deleted for good. */
export function DeleteAccount({ lang }: { lang: Lang }) {
  const { auth } = getDictionary(lang);
  const dialog = useRef<HTMLDialogElement>(null);
  const [state, action] = useActionState(deleteAccount.bind(null, lang), { failed: false });

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="inline-flex min-h-12 items-center rounded-md border border-stop bg-surface px-5 font-medium text-stop hover:bg-stop hover:text-white"
      >
        {auth.deleteAccount}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="delete-title"
        aria-describedby="delete-text"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg bg-surface p-6 text-ink backdrop:bg-ink/60"
      >
        <h2 id="delete-title" className="text-xl font-bold">
          {auth.deleteTitle}
        </h2>
        <p id="delete-text" className="mt-2">
          {auth.deleteText}
        </p>
        {state.failed && (
          <div className="mt-4">
            <FormMessage look="error" text={auth.errors.failed} />
          </div>
        )}
        <form action={action} className="mt-6 flex flex-wrap gap-3">
          <SubmitButton look="danger" label={auth.deleteConfirm} busyLabel={auth.wait} />
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="min-h-12 rounded-md border border-muted px-5 font-medium hover:border-law hover:text-law"
          >
            {auth.cancel}
          </button>
        </form>
      </dialog>
    </>
  );
}
