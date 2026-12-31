/** Shared looks for buttons and links that act like buttons. */
const BASE =
  "inline-flex min-h-12 items-center justify-center rounded-md px-5 font-medium disabled:opacity-60";

export const BUTTON = {
  main: `${BASE} bg-ink text-white hover:bg-law`,
  plain: `${BASE} border border-muted bg-surface hover:border-law hover:text-law`,
  danger: `${BASE} bg-stop text-white hover:bg-ink`,
  dangerPlain: `${BASE} border border-stop bg-surface text-stop hover:bg-stop hover:text-white`,
};
