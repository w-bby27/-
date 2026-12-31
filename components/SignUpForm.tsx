"use client";

import { useActionState } from "react";
import { signUp, type SignUpState } from "@/lib/authActions";
import { getDictionary } from "@/lib/i18n";
import { MIN_PASSWORD } from "@/lib/signUpDetails";
import type { Lang, SignUpField } from "@/lib/types";
import { DepartmentField } from "./DepartmentField";
import { FormMessage } from "./FormMessage";
import { SubmitButton } from "./SubmitButton";
import { TextField } from "./TextField";

const EMPTY: SignUpState = {
  values: { name: "", email: "", department: "", dob: "", phone: "" },
  errors: {},
};

type Props = { lang: Lang; next: string; lastBirthDate: string };

export function SignUpForm({ lang, next, lastBirthDate }: Props) {
  const { auth } = getDictionary(lang);
  const [state, action] = useActionState(signUp.bind(null, lang, next), EMPTY);
  const { values } = state;
  const errorFor = (field: SignUpField) => {
    const error = state.errors[field];
    return error && auth.errors[error];
  };

  if (state.checkEmail) return <FormMessage look="ok" text={auth.checkEmail} />;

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
        label={auth.email}
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={values.email}
        error={errorFor("email")}
      />
      <TextField
        label={auth.password}
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={MIN_PASSWORD}
        hint={auth.passwordHint}
        error={errorFor("password")}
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
      <div className="grid sm:col-span-2">
        <SubmitButton label={auth.signUp} busyLabel={auth.wait} />
      </div>
    </form>
  );
}
