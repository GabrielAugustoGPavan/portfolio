import type { ReactNode } from "react";
import { SignalRail } from "@/components/motion/signal-rail";
import { Container } from "@/components/ui/container";
import { Screenshot } from "@/components/ui/screenshot";
import { TextLink } from "@/components/ui/text-link";
import type { CaseStudy as CaseStudyContent } from "@/content/case-studies";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { EntryList } from "./entry";

type CaseStudyProps = {
  locale: Locale;
  study: CaseStudyContent;
  text: Dictionary["caseStudy"];
};

export function CaseStudy({ locale, study, text }: CaseStudyProps) {
  const { project, cover } = study;

  return (
    <article>
      <Container>
        <div className="relative pt-6 pb-14 sm:pb-18 lg:pb-20">
          <SignalRail />
          <TextLink href={`/${locale}#projects`} className="inline-flex min-h-11 items-center">
            {text.back}
          </TextLink>
          <header className="mt-6">
            <h1 className="max-w-[15ch] text-display">{project.title[locale]}</h1>
            <div className="mt-8 grid gap-x-12 gap-y-3 lg:grid-cols-entry">
              <p className="text-muted">{project.participation[locale]}</p>
              <p className="max-w-[44ch] text-heading">{study.lead[locale]}</p>
            </div>
          </header>
          <figure className="mt-10 lg:mt-14">
            <Screenshot
              image={cover.image}
              alt={cover.alt[locale]}
              sizes="(min-width: 1160px) 1064px, 100vw"
              eager
            />
            <figcaption className="mt-3 text-base text-muted">
              {study.screenshotsNote[locale]}
            </figcaption>
          </figure>

          <div className="mt-14 space-y-12 lg:mt-20 lg:space-y-16">
            <Part title={text.problem}>
              <p>{study.problem[locale]}</p>
            </Part>
            <Part title={text.role}>
              <EntryList items={project.contributions.map((item) => item[locale])} />
              <p>{study.teamwork[locale]}</p>
            </Part>
          </div>

          <section aria-labelledby="solution-title" className="mt-14 lg:mt-20">
            <h2 id="solution-title" className="text-title">
              {text.solution}
            </h2>
            {study.solutions.map(({ title, description, screenshot }) => {
              const isPortrait = screenshot.image.height > screenshot.image.width;

              return (
                <div
                  key={title.pt}
                  className="mt-10 grid items-start gap-x-12 gap-y-6 border-t border-divider pt-9 lg:mt-14 lg:grid-cols-entry"
                >
                  <div className="max-w-[60ch]">
                    <h3 className="text-heading text-balance">{title[locale]}</h3>
                    <p className="mt-3">{description[locale]}</p>
                  </div>
                  <Screenshot
                    image={screenshot.image}
                    alt={screenshot.alt[locale]}
                    sizes={isPortrait ? "18rem" : "(min-width: 1160px) 592px, 100vw"}
                    className={isPortrait ? "max-w-72" : ""}
                  />
                </div>
              );
            })}
          </section>

          <div className="mt-14 space-y-12 lg:mt-20 lg:space-y-16">
            <Part title={text.results}>
              <EntryList items={study.results.map((item) => item[locale])} />
            </Part>
            <Part title={text.technologies}>
              <p className="font-semibold">{study.technologies.join(", ")}</p>
            </Part>
          </div>
        </div>
      </Container>
    </article>
  );
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-12 gap-y-4 lg:grid-cols-entry">
      <h2 className="text-title">{title}</h2>
      <div className="max-w-[68ch] space-y-6 lg:pt-1.5">{children}</div>
    </section>
  );
}
