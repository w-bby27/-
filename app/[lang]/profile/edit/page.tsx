import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { FormMessage } from "@/components/FormMessage";
import { PageHeading } from "@/components/PageHeading";
import { ProfileForm } from "@/components/ProfileForm";
import { getDictionary } from "@/lib/i18n";
import { loadProfile } from "@/lib/loadProfile";
import { lastBirthDate } from "@/lib/signUpDetails";
import type { Lang } from "@/lib/types";

type Props = { params: Promise<{ lang: Lang }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getDictionary((await params).lang).auth.editProfile };
}

export default async function EditProfilePage({ params }: Props) {
  const { lang } = await params;
  const { auth } = getDictionary(lang);
  const profile = await loadProfile();

  return (
    <Container>
      <div className="mx-auto max-w-2xl">
        <PageHeading title={auth.editProfile} text={auth.editProfileText} />
        {profile ? (
          <div className="rounded-lg border border-line bg-surface p-5 sm:p-8">
            <ProfileForm
              lang={lang}
              email={profile.email}
              initial={{
                name: profile.full_name,
                department: profile.department,
                dob: profile.date_of_birth,
                phone: profile.phone,
              }}
              lastBirthDate={lastBirthDate()}
            />
          </div>
        ) : (
          <FormMessage look="error" text={auth.noProfile} />
        )}
      </div>
    </Container>
  );
}
