import { getDictionary } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { Container } from "./Container";

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <footer className="mt-auto border-t border-line bg-surface print:hidden">
      <Container className="flex flex-col gap-1 py-6 text-sm text-muted sm:flex-row sm:justify-between">
        <p className="font-medium text-ink">{t.siteName}</p>
        <p>{t.footerText}</p>
      </Container>
    </footer>
  );
}
