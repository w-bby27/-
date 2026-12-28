"use client";

import { useSyncExternalStore } from "react";
import { formatToday } from "@/lib/format";
import type { Lang } from "@/lib/types";

/** Checks once a minute, so the date moves on after midnight. */
function subscribe(update: () => void) {
  const timer = setInterval(update, 60_000);
  return () => clearInterval(timer);
}

/** Worked out in the browser, because the pages are built ahead of time. */
export function TodayDate({ lang }: { lang: Lang }) {
  const text = useSyncExternalStore(
    subscribe,
    () => {
      const { hijri, gregorian } = formatToday(lang);
      return `${hijri} | ${gregorian}`;
    },
    () => "",
  );
  return <p className="min-h-[1lh] print:hidden">{text}</p>;
}
