import type { MetadataRoute } from "next";
import { caseStudies, caseStudyPath } from "@/content/case-studies";
import { locales } from "@/i18n/config";
import { alternatesFor, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...caseStudies.map(caseStudyPath)];

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: new URL(`/${locale}${path}`, siteUrl).href,
      alternates: { languages: alternatesFor(path) },
    })),
  );
}
