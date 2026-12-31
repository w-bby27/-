import type { Metadata } from "next";
import { AuthCard } from "@/components/AuthCard";
import { FormMessage } from "@/components/FormMessage";
import { SignInForm } from "@/components/SignInForm";
import { safeNext, withNext } from "@/lib/authPaths";
import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

type Props = {
  params: Promise<{ lang: Lang }>;
  searchParams: Promise<{ next?: string | string[]; deleted?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getDictionary((await params).lang).auth.signIn };
}

export default async function SignInPage({ params, searchParams }: Props) {
  const { lang } = await params;
  const query = await searchParams;
  const next = safeNext(query.next, lang);
  const { auth } = getDictionary(lang);

  return (
    <AuthCard
      title={auth.signIn}
      text={auth.signInText}
      question={auth.noAccount}
      linkText={auth.signUp}
      href={withNext(`/${lang}/sign-up`, next, lang)}
    >
      {query.deleted && (
        <div className="mb-5">
          <FormMessage look="ok" text={auth.deleted} />
        </div>
      )}
      <SignInForm lang={lang} next={next} />
    </AuthCard>
  );
}
