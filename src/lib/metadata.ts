import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { languageTags, type Locale } from "@/i18n/config";
import { alternatesFor } from "./site";

type PageMetadataOptions = {
  locale: Locale;
  /** Caminho sem o idioma; vazio na página inicial. */
  path?: string;
  title: string;
  description: string;
};

export function pageMetadata({ locale, path = "", title, description }: PageMetadataOptions): Metadata {
  const url = `/${locale}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url, languages: alternatesFor(path) },
    openGraph: {
      type: "website",
      siteName: profile.name,
      title,
      description,
      url,
      locale: languageTags[locale].replace("-", "_"),
    },
    twitter: { card: "summary_large_image" },
  };
}
