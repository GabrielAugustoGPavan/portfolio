import { notFound } from "next/navigation";
import { caseStudies, findCaseStudy } from "@/content/case-studies";
import { hasLocale, locales } from "@/i18n/config";
import { shareImage } from "@/lib/share-image";

export { shareImageAlt as alt, shareImageSize as size } from "@/lib/share-image";
export const contentType = "image/png";

// Uma rota de imagem não herda os parâmetros do layout, por isso o idioma entra aqui.
export function generateStaticParams() {
  return caseStudies.flatMap((study) =>
    locales.map((locale) => ({ locale, slug: study.project.slug })),
  );
}

type ImageProps = { params: Promise<{ locale: string; slug: string }> };

export default async function CaseStudyImage({ params }: ImageProps) {
  const { locale, slug } = await params;
  const study = findCaseStudy(slug);
  if (!hasLocale(locale) || !study) notFound();

  return shareImage(study.project.title[locale]);
}
