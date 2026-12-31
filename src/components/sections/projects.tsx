import { TextLink } from "@/components/ui/text-link";
import { caseStudyPath, findCaseStudy } from "@/content/case-studies";
import { projects } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { Entry, EntryList } from "./entry";
import { Section } from "./section";

type ProjectsProps = {
  locale: Locale;
  text: Dictionary["projects"];
};

export function Projects({ locale, text }: ProjectsProps) {
  return (
    <Section id="projects" title={text.title}>
      {projects.map((project) => {
        const facts = [
          { label: text.technologies, value: project.technologies?.join(", ") },
          { label: text.result, value: project.result?.[locale] },
        ].filter((fact) => fact.value);
        const study = findCaseStudy(project.slug);

        return (
          <Entry
            key={project.slug}
            title={project.title[locale]}
            details={[project.participation[locale]]}
          >
            <p>{project.summary[locale]}</p>
            <div>
              <h4 className="mb-2 font-semibold">{text.contributions}</h4>
              <EntryList items={project.contributions.map((item) => item[locale])} />
            </div>
            {facts.length > 0 && (
              <dl className="flex flex-wrap gap-x-10 gap-y-3">
                {facts.map(({ label, value }) => (
                  <div key={label}>
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {study && (
              <TextLink
                href={`/${locale}${caseStudyPath(study)}`}
                className="inline-flex min-h-11 items-center font-semibold"
              >
                {text.caseStudy}
              </TextLink>
            )}
          </Entry>
        );
      })}
    </Section>
  );
}
