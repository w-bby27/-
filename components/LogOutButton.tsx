import { signOut } from "@/lib/authActions";
import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { SubmitButton } from "./SubmitButton";

export function LogOutButton({ lang }: { lang: Lang }) {
  const { auth } = getDictionary(lang);
  return (
    <form action={signOut.bind(null, lang)}>
      <SubmitButton look="plain" label={auth.logOut} busyLabel={auth.wait} />
    </form>
  );
}
