import type { ReactNode } from "react";
import { getDictionary } from "@/lib/i18n";
import type { Profile } from "@/lib/profile";
import type { Lang } from "@/lib/types";
import { DualDate } from "./DualDate";

type Props = { profile: Profile & { email: string }; lang: Lang };

export function ProfileDetails({ profile, lang }: Props) {
  const t = getDictionary(lang);
  const rows: [string, ReactNode][] = [
    [t.auth.name, <bdi key="name">{profile.full_name}</bdi>],
    [t.auth.email, <bdi key="email">{profile.email}</bdi>],
    [t.auth.department, t.departments[profile.department]],
    [t.auth.dob, <DualDate key="dob" iso={profile.date_of_birth} lang={lang} />],
    [t.auth.phone, <bdi key="phone" dir="ltr">{profile.phone}</bdi>],
  ];
  return (
    <dl className="grid gap-x-8 gap-y-5 rounded-lg border border-line bg-surface p-5 sm:grid-cols-2 sm:p-8">
      {rows.map(([label, value]) => (
        <div key={label} className="min-w-0">
          <dt className="text-sm text-muted">{label}</dt>
          <dd className="text-lg font-medium wrap-anywhere">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
