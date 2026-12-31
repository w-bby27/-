import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "./Container";
import { PageHeading } from "./PageHeading";

type Props = {
  title: string;
  text: string;
  children: ReactNode;
  question: string;
  linkText: string;
  href: string;
  wide?: boolean;
};

/** The frame shared by the sign in and sign up screens. */
export function AuthCard({ title, text, children, question, linkText, href, wide }: Props) {
  return (
    <Container>
      <div className={`mx-auto ${wide ? "max-w-2xl" : "max-w-md"}`}>
        <PageHeading title={title} text={text} />
        <div className="rounded-lg border border-line bg-surface p-5 sm:p-8">{children}</div>
        <p className="mt-4 flex flex-wrap items-center gap-x-2">
          {question}
          <Link
            href={href}
            className="inline-flex min-h-11 items-center font-medium text-law underline underline-offset-4"
          >
            {linkText}
          </Link>
        </p>
      </div>
    </Container>
  );
}
