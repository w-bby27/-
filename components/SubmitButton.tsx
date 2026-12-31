"use client";

import { useFormStatus } from "react-dom";

const STYLE = {
  main: "bg-ink text-white hover:bg-law",
  plain: "border border-muted bg-surface hover:border-law hover:text-law",
  danger: "bg-stop text-white hover:bg-ink",
};

type Props = { label: string; busyLabel: string; look?: keyof typeof STYLE };

export function SubmitButton({ label, busyLabel, look = "main" }: Props) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex min-h-12 items-center justify-center rounded-md px-5 font-medium disabled:opacity-60 ${STYLE[look]}`}
    >
      {pending ? busyLabel : label}
    </button>
  );
}
