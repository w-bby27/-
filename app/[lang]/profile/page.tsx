import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { DeleteAccount } from "@/components/DeleteAccount";
import { FormMessage } from "@/components/FormMessage";
import { LogOutButton } from "@/components/LogOutButton";
import { PageHeading } from "@/components/PageHeading";
import { ProfileDetails } from "@/components/ProfileDetails";
import { getDictionary } from "@/lib/i18n";
import { loadProfile } from "@/lib/loadProfile";
import type { Lang } from "@/lib/types";

type Props = { params: Promise<{ lang: Lang }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getDictionary((await params).lang).auth.profile };
}

export default async function ProfilePage({ params }: Props) {
  const { lang } = await params;
  const { auth } = getDictionary(lang);
  const profile = await loadProfile();

  return (
    <Container>
      <PageHeading title={auth.profile} text={auth.profileText} />
      {profile ? (
        <ProfileDetails profile={profile} lang={lang} />
      ) : (
        <FormMessage look="error" text={auth.noProfile} />
      )}
      <div className="mt-6 flex flex-wrap gap-3">
        <LogOutButton lang={lang} />
        {profile && <DeleteAccount lang={lang} />}
      </div>
    </Container>
  );
}
