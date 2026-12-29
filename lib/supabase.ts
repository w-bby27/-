import { createClient } from "@supabase/supabase-js";

/** Reads as a visitor, so the database only returns published documents. */
export function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Supabase settings are missing. See .env.example.");
  return createClient(url, key, { auth: { persistSession: false } });
}
