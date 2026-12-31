import { cache } from "react";
import type { Profile } from "./profile";
import { getAccount, getSupabase } from "./supabase";

/** The signed-in person's own details. The email lives with their sign-in account. */
export const loadProfile = cache(async (): Promise<(Profile & { email: string }) | null> => {
  const account = await getAccount();
  if (!account) return null;
  const { data, error } = await (await getSupabase())
    .from("profiles")
    .select("full_name, department, date_of_birth, phone, can_edit")
    .eq("id", account.id)
    .maybeSingle<Profile>();
  if (error) throw new Error(`Could not load the profile: ${error.message}`);
  return data && { ...data, email: account.email };
});
