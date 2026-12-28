import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { Container } from "./Container";

export function DemoNotice({ lang }: { lang: Lang }) {
  return (
    <div className="bg-ink text-white">
      <Container className="py-2 text-sm">{getDictionary(lang).demoNotice}</Container>
    </div>
  );
}
