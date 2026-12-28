"use client";

import { Icon } from "./Icon";

export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 items-center gap-2 rounded-md border border-muted bg-surface px-4 font-medium hover:border-law hover:text-law print:hidden"
    >
      <Icon name="print" />
      {label}
    </button>
  );
}
