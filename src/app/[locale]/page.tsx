import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PersonJsonLd } from "@/components/person-json-ld";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Timeline } from "@/components/sections/timeline";
import { profile } from "@/content/profile";
import { hasLocale, languageTags } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { homeAlternates } from "@/lib/site";

// Refaz a página uma vez por dia para que a marca de hoje na linha do tempo não fique parada.
export const revalidate = 86400;

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const { meta } = getDictionary(locale);

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: homeAlternates,
    },
    openGraph: {
      type: "website",
      siteName: profile.name,
      title: meta.title,
      description: meta.description,
      url: `/${locale}`,
      locale: languageTags[locale].replace("-", "_"),
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dictionary = getDictionary(locale);

  return (
    <>
      <PersonJsonLd locale={locale} />
      <Hero text={dictionary.hero} email={profile.email} />
      <Projects locale={locale} text={dictionary.projects} />
      <Experience locale={locale} text={dictionary.experience} periodText={dictionary.period} />
      <Timeline locale={locale} text={dictionary.timeline} periodText={dictionary.period} />
      <Skills locale={locale} text={dictionary.skills} />
      <Contact locale={locale} text={dictionary.contact} />
    </>
  );
}
