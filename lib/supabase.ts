import { createServerClient, type CookieMethodsServer } from "@supabase/ssr";
import { cookies } from "next/headers";
import { cache } from "react";

export function createSupabase(cookieMethods: CookieMethodsServer) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Supabase settings are missing. See .env.example.");
  return createServerClient(url, key, { cookies: cookieMethods });
}

/** Acts as the signed-in person, so the database decides what they can read. */
export async function getSupabase() {
  const store = await cookies();
  return createSupabase({
    getAll: () => store.getAll(),
    setAll: (list) => {
      try {
        list.forEach(({ name, value, options }) => store.set(name, value, options));
      } catch {
        // Pages can't set cookies. proxy.ts already refreshes the session.
      }
    },
  });
}

/** The signed-in person's id and email, or null. */
export const getAccount = cache(async () => {
  const { data } = await (await getSupabase()).auth.getClaims();
  return data ? { id: data.claims.sub, email: data.claims.email ?? "" } : null;
});
