"use client";

import { useActionState } from "react";
import { signIn } from "@/lib/authActions";
import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { FormMessage } from "./FormMessage";
import { SubmitButton } from "./SubmitButton";
import { TextField } from "./TextField";

export function SignInForm({ lang, next }: { lang: Lang; next: string }) {
  const { auth } = getDictionary(lang);
  const [state, action] = useActionState(signIn.bind(null, lang, next), { email: "" });

  return (
    <form action={action} noValidate className="flex flex-col gap-5">
      {state.error && <FormMessage look="error" text={auth.errors[state.error]} />}
      <TextField
        label={auth.email}
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state.email}
      />
      <TextField
        label={auth.password}
        name="password"
        type="password"
        autoComplete="current-password"
      />
      <SubmitButton label={auth.signIn} busyLabel={auth.wait} />
    </form>
  );
}
