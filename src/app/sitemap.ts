import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { homeAlternates, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: new URL(`/${locale}`, siteUrl).href,
    alternates: { languages: homeAlternates },
  }));
}
