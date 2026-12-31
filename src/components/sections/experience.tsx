import { experiences } from "@/content/experience";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { capitalize, formatPeriod } from "@/lib/dates";
import { Entry, EntryList } from "./entry";
import { Section } from "./section";

type ExperienceProps = {
  locale: Locale;
  text: Dictionary["experience"];
  periodText: Dictionary["period"];
};

export function Experience({ locale, text, periodText }: ExperienceProps) {
  return (
    <Section id="experience" title={text.title}>
      {experiences.map((experience) => (
        <Entry
          key={experience.period.start}
          title={experience.role[locale]}
          details={[
            experience.program[locale],
            experience.place[locale],
            capitalize(formatPeriod(experience.period, locale, periodText)),
          ]}
        >
          <EntryList items={experience.activities.map((item) => item[locale])} />
          {experience.result && <p className="font-semibold">{experience.result[locale]}</p>}
        </Entry>
      ))}
    </Section>
  );
}
