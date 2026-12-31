"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { safeNext } from "./authPaths";
import { DEFAULT_LANG, isLang } from "./i18n";
import {
  checkProfile,
  checkSignUp,
  cleanPhone,
  type ProfileField,
  type ProfileValues,
  type SignUpValues,
} from "./signUpDetails";
import { getAccount, getSupabase } from "./supabase";
import type { AuthError, SignUpField } from "./types";

export type SignInState = { email: string; error?: AuthError };
export type SignUpState = {
  values: SignUpValues;
  errors: Partial<Record<SignUpField, AuthError>>;
  error?: AuthError;
  checkEmail?: boolean;
};

export type ProfileState = {
  values: ProfileValues;
  errors: Partial<Record<ProfileField, AuthError>>;
  error?: AuthError;
};

const read = (form: FormData, name: string) => String(form.get(name) ?? "").trim();
const readProfile = (form: FormData): ProfileValues => ({
  name: read(form, "name"),
  department: read(form, "department"),
  dob: read(form, "dob"),
  phone: read(form, "phone"),
});
const langOf = (value: string) => (isLang(value) ? value : DEFAULT_LANG);

/** Turns Supabase's error codes into messages we can translate. */
function errorOf(code: string | undefined): AuthError {
  switch (code) {
    case "invalid_credentials":
      return "wrong";
    case "email_not_confirmed":
      return "unconfirmed";
    case "user_already_exists":
    case "email_exists":
      return "taken";
    case "weak_password":
      return "weak";
    case "email_address_invalid":
    case "validation_failed":
      return "email";
    case "over_request_rate_limit":
    case "over_email_send_rate_limit":
      return "tooMany";
    default:
      return "failed";
  }
}

export async function signIn(
  langValue: string,
  next: string,
  _state: SignInState,
  form: FormData,
): Promise<SignInState> {
  const lang = langOf(langValue);
  const email = read(form, "email");
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { email, error: "wrong" };

  const { error } = await (await getSupabase()).auth.signInWithPassword({ email, password });
  if (error) return { email, error: errorOf(error.code) };
  revalidatePath("/", "layout");
  redirect(safeNext(next, lang));
}

export async function signUp(
  langValue: string,
  next: string,
  _state: SignUpState,
  form: FormData,
): Promise<SignUpState> {
  const lang = langOf(langValue);
  const values: SignUpValues = { ...readProfile(form), email: read(form, "email") };
  const password = String(form.get("password") ?? "");
  const errors = checkSignUp(values, password);
  if (Object.keys(errors).length) return { values, errors };

  const { data, error } = await (await getSupabase()).auth.signUp({
    email: values.email,
    password,
    options: {
      data: {
        full_name: values.name,
        department: values.department,
        date_of_birth: values.dob,
        phone: cleanPhone(values.phone),
      },
    },
  });
  if (error) {
    const reason = errorOf(error.code);
    if (reason === "taken" || reason === "email") return { values, errors: { email: reason } };
    if (reason === "weak") return { values, errors: { password: reason } };
    return { values, errors: {}, error: reason };
  }
  // No session means Supabase is set to confirm emails first.
  if (!data.session) return { values, errors: {}, checkEmail: true };
  revalidatePath("/", "layout");
  redirect(safeNext(next, lang));
}

export async function updateProfile(
  langValue: string,
  _state: ProfileState,
  form: FormData,
): Promise<ProfileState> {
  const lang = langOf(langValue);
  const values = readProfile(form);
  const errors = checkProfile(values);
  if (Object.keys(errors).length) return { values, errors };

  const account = await getAccount();
  if (!account) redirect(`/${lang}/sign-in`);
  const { data, error } = await (await getSupabase())
    .from("profiles")
    .update({
      full_name: values.name,
      department: values.department,
      date_of_birth: values.dob,
      phone: cleanPhone(values.phone),
    })
    .eq("id", account.id)
    .select("id");
  if (error || !data.length) return { values, errors: {}, error: "failed" };
  revalidatePath("/", "layout");
  redirect(`/${lang}/profile?saved=1`);
}

export async function signOut(langValue: string) {
  await (await getSupabase()).auth.signOut({ scope: "local" });
  revalidatePath("/", "layout");
  redirect(`/${langOf(langValue)}/sign-in`);
}

export async function deleteAccount(langValue: string): Promise<{ error?: AuthError }> {
  const supabase = await getSupabase();
  const { error } = await supabase.rpc("delete_own_account");
  if (error) return { error: "failed" };
  await supabase.auth.signOut({ scope: "local" });
  revalidatePath("/", "layout");
  redirect(`/${langOf(langValue)}/sign-in?deleted=1`);
}
