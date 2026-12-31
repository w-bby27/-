"use client";

import { useActionState, useRef } from "react";
import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { BUTTON } from "./buttonStyles";
import { FormMessage } from "./FormMessage";
import { SubmitButton } from "./SubmitButton";

type Props<E extends string> = {
  lang: Lang;
  text: { button: string; title: string; warning: string; confirm: string };
  errors: Record<E, string>;
  action: () => Promise<{ error?: E }>;
};

/** Asks once more before something is deleted for good. */
export function ConfirmDelete<E extends string>({ lang, text, errors, action }: Props<E>) {
  const { auth } = getDictionary(lang);
  const dialog = useRef<HTMLDialogElement>(null);
  const [state, run] = useActionState<{ error?: E }>(() => action(), {});

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className={BUTTON.dangerPlain}
      >
        {text.button}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="delete-title"
        aria-describedby="delete-text"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg bg-surface p-6 text-ink backdrop:bg-ink/60"
      >
        <h2 id="delete-title" className="text-xl font-bold">
          {text.title}
        </h2>
        <p id="delete-text" className="mt-2">
          {text.warning}
        </p>
        {state.error && (
          <div className="mt-4">
            <FormMessage look="error" text={errors[state.error]} />
          </div>
        )}
        <form action={run} className="mt-6 flex flex-wrap gap-3">
          <SubmitButton look="danger" label={text.confirm} busyLabel={auth.wait} />
          <button type="button" onClick={() => dialog.current?.close()} className={BUTTON.plain}>
            {auth.cancel}
          </button>
        </form>
      </dialog>
    </>
  );
}
