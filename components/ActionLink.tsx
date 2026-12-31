import Link from "next/link";

type Props = { href: string; label: string; newTab?: boolean };

/** A link that sits beside the Print button on a document. */
export function ActionLink({ href, label, newTab }: Props) {
  return (
    <Link
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className="inline-flex min-h-11 items-center rounded-md border border-muted bg-surface px-4 font-medium hover:border-law hover:text-law print:hidden"
    >
      {label}
    </Link>
  );
}
