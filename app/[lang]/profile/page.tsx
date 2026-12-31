import type { Metadata } from "next";
import Link from "next/link";
import { BUTTON } from "@/components/buttonStyles";
import { Container } from "@/components/Container";
import { DeleteAccount } from "@/components/DeleteAccount";
import { FormMessage } from "@/components/FormMessage";
import { LogOutButton } from "@/components/LogOutButton";
import { PageHeading } from "@/components/PageHeading";
import { ProfileDetails } from "@/components/ProfileDetails";
import { getDictionary } from "@/lib/i18n";
import { loadProfile } from "@/lib/loadProfile";
import type { Lang } from "@/lib/types";

type Props = {
  params: Promise<{ lang: Lang }>;
  searchParams: Promise<{ saved?: string | string[] }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getDictionary((await params).lang).auth.profile };
}

export default async function ProfilePage({ params, searchParams }: Props) {
  const { lang } = await params;
  const { auth } = getDictionary(lang);
  const profile = await loadProfile();
  const { saved } = await searchParams;

  return (
    <Container>
      <PageHeading title={auth.profile} text={auth.profileText} />
      {saved && (
        <div className="mb-6">
          <FormMessage look="ok" text={auth.saved} />
        </div>
      )}
      {profile ? (
        <ProfileDetails profile={profile} lang={lang} />
      ) : (
        <FormMessage look="error" text={auth.noProfile} />
      )}
      <div className="mt-6 flex flex-wrap gap-3">
        {profile && (
          <Link href={`/${lang}/profile/edit`} className={BUTTON.main}>
            {auth.editProfile}
          </Link>
        )}
        <LogOutButton lang={lang} />
        {profile && <DeleteAccount lang={lang} />}
      </div>
    </Container>
  );
}
