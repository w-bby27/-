import type { ReactNode } from "react";

type Props = { title: string; hint?: string; children: ReactNode };

/** One titled part of a long form. */
export function FormSection({ title, hint, children }: Props) {
  return (
    <section className="rounded-lg border border-line bg-surface p-4 sm:p-8">
      <h2 className="text-xl font-bold">{title}</h2>
      {hint && <p className="mt-1 text-muted">{hint}</p>}
      <div className="mt-5 flex flex-col gap-5">{children}</div>
    </section>
  );
}
