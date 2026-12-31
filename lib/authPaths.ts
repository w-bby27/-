import type { Lang } from "./types";

const AUTH_PATH = /^\/(ar|en)\/(sign-in|sign-up)\/?$/;

/** The only screens that open without signing in. */
export const isAuthPath = (pathname: string) => AUTH_PATH.test(pathname);

/** Where to go after signing in: a page on this site, in the current language. */
export function safeNext(next: unknown, lang: Lang) {
  const home = `/${lang}`;
  if (typeof next !== "string" || !/^\/(ar|en)(?=[/?]|$)/.test(next)) return home;
  if (/[\\\u0000-\u001f]/.test(next) || isAuthPath(next.split("?")[0])) return home;
  return next.replace(/^\/(ar|en)/, home);
}

export const withNext = (path: string, next: string, lang: Lang) =>
  next === `/${lang}` ? path : `${path}?next=${encodeURIComponent(next)}`;
