import { languageTags, locales } from "@/i18n/config";

export const siteUrl = new URL("https://gabriel-pavan.vercel.app");

/** Versões de cada idioma da página inicial, para `hreflang` e sitemap. */
export const homeAlternates: Record<string, string> = {
  ...Object.fromEntries(
    locales.map((locale) => [languageTags[locale], new URL(`/${locale}`, siteUrl).href]),
  ),
  "x-default": new URL("/pt", siteUrl).href,
};
