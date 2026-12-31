import type { Metadata } from "next";
import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { DemoNotice } from "@/components/DemoNotice";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { dirOf, getDictionary, isLang, LANGS } from "@/lib/i18n";
import { isEditor } from "@/lib/loadManaged";
import "../globals.css";

const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
});
const alexandria = Alexandria({ subsets: ["arabic", "latin"], variable: "--font-alexandria" });

type Props = { children: ReactNode; params: Promise<{ lang: string }> };

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: { default: t.siteName, template: `%s | ${t.siteName}` },
    description: t.siteDescription,
  };
}

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html
      lang={lang}
      dir={dirOf(lang)}
      data-scroll-behavior="smooth"
      className={`${plex.variable} ${alexandria.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:bg-surface focus:p-3 focus:font-medium"
        >
          {getDictionary(lang).skip}
        </a>
        <DemoNotice lang={lang} />
        <SiteHeader lang={lang} canEdit={await isEditor()} />
        <main id="main" className="pb-16">
          {children}
        </main>
        <SiteFooter lang={lang} />
      </body>
    </html>
  );
}
