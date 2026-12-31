import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { mainContentId, SkipLink } from "@/components/layout/skip-link";
import { MotionProvider } from "@/components/motion/motion-provider";
import { hasLocale, languageTags, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { archivo } from "@/lib/fonts";
import { siteUrl } from "@/lib/site";
import "../globals.css";

export const dynamicParams = false;

export const metadata: Metadata = { metadataBase: siteUrl };

export const viewport: Viewport = { themeColor: "#07110f" };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dictionary = getDictionary(locale);

  return (
    // Com o atributo, o Next abre cada página no topo; a rolagem suave fica só para as âncoras.
    <html
      lang={languageTags[locale]}
      data-scroll-behavior="smooth"
      className={archivo.variable}
    >
      <body>
        <SkipLink>{dictionary.layout.skipToContent}</SkipLink>
        <SiteHeader locale={locale} dictionary={dictionary} />
        <main id={mainContentId} tabIndex={-1} className="outline-none">
          <MotionProvider>{children}</MotionProvider>
        </main>
        <SiteFooter text={dictionary.layout} />
      </body>
    </html>
  );
}
