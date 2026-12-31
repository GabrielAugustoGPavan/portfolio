import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/sections/case-study";
import { Contact } from "@/components/sections/contact";
import { caseStudies, caseStudyPath, findCaseStudy } from "@/content/case-studies";
import { profile } from "@/content/profile";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";

type CaseStudyPageProps = PageProps<"/[locale]/projects/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.project.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const study = findCaseStudy(slug);
  if (!hasLocale(locale) || !study) notFound();

  return pageMetadata({
    locale,
    path: caseStudyPath(study),
    title: `${study.project.title[locale]} | ${profile.name}`,
    description: study.lead[locale],
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { locale, slug } = await params;
  const study = findCaseStudy(slug);
  if (!hasLocale(locale) || !study) notFound();
  const dictionary = getDictionary(locale);

  return (
    <>
      <CaseStudy locale={locale} study={study} text={dictionary.caseStudy} />
      <Contact locale={locale} text={dictionary.contact} />
    </>
  );
}
