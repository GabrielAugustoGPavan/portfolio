import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";

type ContactProps = {
  locale: Locale;
  text: Dictionary["contact"];
};

export function Contact({ locale, text }: ContactProps) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-divider">
      <Container className="py-14 sm:py-18 lg:py-20">
        <h2 id="contact-title" className="text-title">
          {text.title}
        </h2>
        <p className="mt-6">
          <TextLink
            href={`mailto:${profile.email}`}
            className="text-email font-semibold wrap-anywhere"
          >
            {profile.email}
          </TextLink>
        </p>
        <ul className="mt-6 flex flex-wrap items-center gap-x-8">
          <li>
            <TextLink href={profile.linkedin} className="inline-flex min-h-11 items-center">
              LinkedIn
            </TextLink>
          </li>
          <li>
            <TextLink href={profile.github} className="inline-flex min-h-11 items-center">
              GitHub
            </TextLink>
          </li>
          <li className="text-muted">{profile.location[locale]}</li>
        </ul>
      </Container>
    </section>
  );
}
