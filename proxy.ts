import { NextResponse, type NextRequest } from "next/server";
import { isAuthPath, withNext } from "@/lib/authPaths";
import { DEFAULT_LANG, isLang, LANG_COOKIE } from "@/lib/i18n";
import { createSupabase } from "@/lib/supabase";

/** Picks the language, keeps the session fresh and sends visitors to sign in first. */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const lang = pathname.split("/")[1];

  // Addresses without a language go to the reader's last choice, or Arabic.
  if (!isLang(lang)) {
    const saved = request.cookies.get(LANG_COOKIE)?.value ?? "";
    const url = request.nextUrl.clone();
    url.pathname = `/${isLang(saved) ? saved : DEFAULT_LANG}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  let response = NextResponse.next({ request });
  const supabase = createSupabase({
    getAll: () => request.cookies.getAll(),
    setAll: (list, headers) => {
      list.forEach(({ name, value }) => request.cookies.set(name, value));
      response = NextResponse.next({ request });
      list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value));
    },
  });
  const { data } = await supabase.auth.getClaims();

  const send = (path: string) => {
    // 303 turns a form submission into a normal page visit.
    const redirect = NextResponse.redirect(new URL(path, request.url), 303);
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    redirect.headers.set("Cache-Control", "private, no-store");
    return redirect;
  };

  if (!data && !isAuthPath(pathname)) {
    return send(withNext(`/${lang}/sign-in`, pathname + search, lang));
  }
  if (data && isAuthPath(pathname) && request.method === "GET") return send(`/${lang}`);
  return response;
}

// Everything except the site's own scripts, styles, fonts and icon.
export const config = { matcher: ["/((?!_next/|icon\\.svg$|favicon\\.ico$).*)"] };
