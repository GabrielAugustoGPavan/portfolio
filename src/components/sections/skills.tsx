import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { skillGroups } from "@/content/skills";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";

type SkillsProps = {
  locale: Locale;
  text: Dictionary["skills"];
};

export function Skills({ locale, text }: SkillsProps) {
  return (
    <section id="skills" aria-labelledby="skills-title">
      <Container className="py-14 sm:py-18 lg:py-20">
        <h2 id="skills-title" className="text-title">
          {text.title}
        </h2>
        <Reveal className="mt-8 grid gap-x-16 gap-y-10 md:grid-cols-2 lg:mt-12">
          {skillGroups.map((group) => (
            <div key={group.title.pt}>
              <h3 className="text-heading">{group.title[locale]}</h3>
              <ul className="mt-3">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name.pt}
                    className="flex flex-wrap justify-between gap-x-6 border-t border-divider py-2.5"
                  >
                    <span className="font-semibold">{skill.name[locale]}</span>
                    {skill.evidence && (
                      <span className="text-muted">{skill.evidence[locale]}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
