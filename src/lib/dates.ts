import { languageTags, type Locale } from "@/i18n/config";

/** Mês no formato AAAA-MM. */
export type YearMonth = `${number}-${number}`;

/** Sem `end`, o período ainda está em andamento. */
export type Period = { start: YearMonth; end?: YearMonth };

type PeriodText = { since: string; to: string };

export function formatMonth(value: YearMonth, locale: Locale): string {
  // UTC evita que o fuso de quem gera o site mude o mês.
  return new Intl.DateTimeFormat(languageTags[locale], {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}-01T00:00:00Z`));
}

export function currentDate(): Date {
  return new Date();
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function formatPeriod({ start, end }: Period, locale: Locale, text: PeriodText): string {
  const from = formatMonth(start, locale);
  return end ? `${from} ${text.to} ${formatMonth(end, locale)}` : `${text.since} ${from}`;
}
