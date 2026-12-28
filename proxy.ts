import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LANG, isLang, LANG_COOKIE } from "@/lib/i18n";

/** Sends addresses without a language to the reader's last choice, or Arabic. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isLang(pathname.split("/")[1])) return NextResponse.next();

  const saved = request.cookies.get(LANG_COOKIE)?.value ?? "";
  const url = request.nextUrl.clone();
  url.pathname = `/${isLang(saved) ? saved : DEFAULT_LANG}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!_next|.*\\..*).*)"] };
