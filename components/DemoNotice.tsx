import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { Container } from "./Container";
import { TodayDate } from "./TodayDate";

export function DemoNotice({ lang }: { lang: Lang }) {
  return (
    <div className="bg-ink text-white">
      <Container className="flex flex-col gap-x-6 py-2 text-sm md:flex-row md:justify-between">
        <p>{getDictionary(lang).demoNotice}</p>
        <TodayDate lang={lang} />
      </Container>
    </div>
  );
}
