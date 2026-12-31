import type { Metadata } from "next";
import { AuthCard } from "@/components/AuthCard";
import { SignUpForm } from "@/components/SignUpForm";
import { safeNext, withNext } from "@/lib/authPaths";
import { getDictionary } from "@/lib/i18n";
import { lastBirthDate } from "@/lib/signUpDetails";
import type { Lang } from "@/lib/types";

type Props = {
  params: Promise<{ lang: Lang }>;
  searchParams: Promise<{ next?: string | string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getDictionary((await params).lang).auth.signUp };
}

export default async function SignUpPage({ params, searchParams }: Props) {
  const { lang } = await params;
  const next = safeNext((await searchParams).next, lang);
  const { auth } = getDictionary(lang);

  return (
    <AuthCard
      wide
      title={auth.signUp}
      text={auth.signUpText}
      question={auth.haveAccount}
      linkText={auth.signIn}
      href={withNext(`/${lang}/sign-in`, next, lang)}
    >
      <SignUpForm lang={lang} next={next} lastBirthDate={lastBirthDate()} />
    </AuthCard>
  );
}
