import type { Period, YearMonth } from "./dates";

function monthIndex(value: YearMonth): number {
  const [year = 0, month = 1] = value.split("-").map(Number);
  return year * 12 + month - 1;
}

/** Converte datas em posições de 0 a 100 dentro do período informado. */
export function createScale(period: Required<Period>) {
  const first = monthIndex(period.start);
  const total = monthIndex(period.end) + 1 - first;
  const toPercent = (month: number) =>
    Math.min(100, Math.max(0, ((month - first) / total) * 100));

  return {
    startOf: (value: YearMonth) => toPercent(monthIndex(value)),
    middleOf: (value: YearMonth) => toPercent(monthIndex(value) + 0.5),
    at: (date: Date) =>
      toPercent(date.getUTCFullYear() * 12 + date.getUTCMonth() + (date.getUTCDate() - 1) / 31),
  };
}

export function yearsIn(period: Required<Period>): number[] {
  const first = Number(period.start.slice(0, 4));
  const last = Number(period.end.slice(0, 4));
  return Array.from({ length: last - first + 1 }, (_, index) => first + index);
}
