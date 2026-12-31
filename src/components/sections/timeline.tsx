import type { ReactNode } from "react";
import { SignalRail } from "@/components/motion/signal-rail";
import { Container } from "@/components/ui/container";
import { courses, degree } from "@/content/education";
import { itInternship } from "@/content/experience";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { capitalize, currentDate, formatMonth, formatPeriod } from "@/lib/dates";
import { createScale, yearsIn } from "@/lib/timeline";

type TimelineProps = {
  locale: Locale;
  text: Dictionary["timeline"];
  periodText: Dictionary["period"];
};

const rowGrid = "lg:grid lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-x-8";
const barClass = "absolute top-1/2 h-4 -translate-y-1/2";

export function Timeline({ locale, text, periodText }: TimelineProps) {
  const scale = createScale(degree.period);
  const years = yearsIn(degree.period);
  const today = scale.at(currentDate());
  const internshipStart = scale.startOf(itInternship.period.start);
  const internshipEnd = itInternship.period.end
    ? scale.startOf(itInternship.period.end)
    : today;

  const yearGrid = (
    <div
      className="absolute inset-0 grid"
      style={{ gridTemplateColumns: `repeat(${years.length}, 1fr)` }}
    >
      {years.map((year) => (
        <span key={year} className="border-l border-divider" />
      ))}
    </div>
  );

  const row = (name: string, detail: string, mark: ReactNode) => (
    <li key={name} className={`${rowGrid} border-b border-divider`}>
      <div className="pt-4 pb-1 lg:pb-4">
        <h3 className="leading-snug font-semibold">{name}</h3>
        <p className="mt-1 text-base text-muted">{detail}</p>
      </div>
      <div aria-hidden="true" className="relative min-h-11">
        {yearGrid}
        <span
          className="absolute inset-y-0 border-l-2 border-dashed border-signal"
          style={{ left: `${today}%` }}
        />
        {mark}
      </div>
    </li>
  );

  return (
    <section id="timeline" aria-labelledby="timeline-title" className="bg-surface">
      <Container className="pb-14 sm:pb-18 lg:pb-20">
        <div className="relative pt-14 sm:pt-18 lg:pt-20">
          <SignalRail />
          <h2 id="timeline-title" className="max-w-[20ch] text-title">
            {text.title}
          </h2>
          <p className="mt-4 max-w-[60ch] text-muted">{text.intro}</p>

          {/* Eixo do tempo: continua a linha que desce pela margem. */}
          <div aria-hidden="true" className={`${rowGrid} relative mt-10`}>
            <span className="absolute bottom-0 -left-3 h-0.5 w-3 bg-trace sm:-left-4 sm:w-4 lg:-left-6 lg:w-[calc(19rem+3.5rem)]" />
            <div
              className="relative grid text-base text-muted tabular-nums lg:col-start-2"
              style={{ gridTemplateColumns: `repeat(${years.length}, 1fr)` }}
            >
              {years.map((year) => (
                <span key={year} className="border-l border-divider pb-3 pl-2">
                  {year}
                </span>
              ))}
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-divider" />
              <span className="absolute bottom-0 left-0 h-0.5 bg-trace" style={{ width: `${today}%` }} />
            </div>
          </div>
        </div>

        <ol>
          {row(
            degree.name[locale],
            `${degree.institution}, ${formatPeriod(degree.period, locale, periodText)}`,
            <span className={`${barClass} inset-x-0 bg-control`}>
              <span className="block h-full bg-foreground" style={{ width: `${today}%` }} />
            </span>,
          )}
          {row(
            itInternship.role[locale],
            capitalize(formatPeriod(itInternship.period, locale, periodText)),
            <span
              className={`${barClass} bg-signal`}
              style={{ left: `${internshipStart}%`, width: `${internshipEnd - internshipStart}%` }}
            />,
          )}
          {courses.map((course) =>
            row(
              course.name[locale],
              [
                course.provider,
                course.hours && `${course.hours} ${text.hours}`,
                course.result?.[locale],
                formatMonth(course.completed, locale),
              ]
                .filter(Boolean)
                .join(", "),
              <span
                className="absolute top-1/2 size-4 -translate-1/2 rounded-full bg-foreground"
                style={{ left: `${scale.middleOf(course.completed)}%` }}
              />,
            ),
          )}
        </ol>

        <div aria-hidden="true" className={rowGrid}>
          <div className="relative h-9 lg:col-start-2">
            <span
              className="absolute top-2 -translate-x-1/2 text-base font-semibold text-signal"
              style={{ left: `${today}%` }}
            >
              {text.today}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
