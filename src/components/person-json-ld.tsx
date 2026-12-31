import { degree } from "@/content/education";
import { itInternship } from "@/content/experience";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import { siteUrl } from "@/lib/site";

/** Dados estruturados que ajudam buscadores a ligar o site à pessoa certa. */
export function PersonJsonLd({ locale }: { locale: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: new URL(`/${locale}`, siteUrl).href,
    jobTitle: itInternship.role[locale],
    email: `mailto:${profile.email}`,
    affiliation: { "@type": "CollegeOrUniversity", name: degree.institution },
    sameAs: [profile.linkedin, profile.github],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
