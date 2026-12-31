"use client";

import Link from "next/link";
import { useActionState } from "react";
import { updateProfile, type ProfileState } from "@/lib/authActions";
import { getDictionary } from "@/lib/i18n";
import type { ProfileField } from "@/lib/signUpDetails";
import type { Lang } from "@/lib/types";
import { BUTTON } from "./buttonStyles";
import { DepartmentField } from "./DepartmentField";
import { FormMessage } from "./FormMessage";
import { SubmitButton } from "./SubmitButton";
import { TextField } from "./TextField";

type Props = {
  lang: Lang;
  email: string;
  initial: ProfileState["values"];
  lastBirthDate: string;
};

export function ProfileForm({ lang, email, initial, lastBirthDate }: Props) {
  const { auth } = getDictionary(lang);
  const [state, action] = useActionState(updateProfile.bind(null, lang), {
    values: initial,
    errors: {},
  });
  const { values } = state;
  const errorFor = (field: ProfileField) => {
    const error = state.errors[field];
    return error && auth.errors[error];
  };

  return (
    <form action={action} noValidate className="grid gap-5 sm:grid-cols-2">
      {state.error && (
        <div className="sm:col-span-2">
          <FormMessage look="error" text={auth.errors[state.error]} />
        </div>
      )}
      <TextField
        label={auth.name}
        name="name"
        autoComplete="name"
        defaultValue={values.name}
        error={errorFor("name")}
      />
      <TextField
        label={auth.phone}
        name="phone"
        type="tel"
        autoComplete="tel"
        defaultValue={values.phone}
        hint={auth.phoneHint}
        error={errorFor("phone")}
      />
      <DepartmentField
        lang={lang}
        defaultValue={values.department}
        error={errorFor("department")}
      />
      <TextField
        label={auth.dob}
        name="dob"
        type="date"
        autoComplete="bday"
        max={lastBirthDate}
        defaultValue={values.dob}
        error={errorFor("dob")}
      />
      <div className="min-w-0 sm:col-span-2">
        <p className="font-medium">{auth.email}</p>
        <p className="wrap-anywhere">
          <bdi>{email}</bdi>
        </p>
        <p className="mt-1 text-sm text-muted">{auth.emailFixed}</p>
      </div>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <SubmitButton label={auth.save} busyLabel={auth.wait} />
        <Link href={`/${lang}/profile`} className={BUTTON.plain}>
          {auth.cancel}
        </Link>
      </div>
    </form>
  );
}
