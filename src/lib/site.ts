import { languageTags, locales } from "@/i18n/config";

export const siteUrl = new URL("https://gabriel-pavan.vercel.app");

/** Endereços de uma página em cada idioma, para `hreflang` e sitemap. */
export function alternatesFor(path = ""): Record<string, string> {
  return {
    ...Object.fromEntries(
      locales.map((locale) => [languageTags[locale], new URL(`/${locale}${path}`, siteUrl).href]),
    ),
    "x-default": new URL(`/pt${path}`, siteUrl).href,
  };
}
