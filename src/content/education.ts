import type { Localized } from "@/i18n/config";
import type { Period, YearMonth } from "@/lib/dates";

export type Degree = {
  name: Localized;
  institution: string;
  period: Required<Period>;
};

export type Course = {
  name: Localized;
  provider?: string;
  hours?: number;
  result?: Localized;
  completed: YearMonth;
};

export const degree: Degree = {
  name: {
    pt: "Graduação em Análise e Desenvolvimento de Sistemas",
    en: "Undergraduate degree in Systems Analysis and Development",
  },
  institution: "Fatec Americana",
  period: { start: "2025-01", end: "2027-12" },
};

export const aiCourse: Course = {
  name: {
    pt: "Inteligência Artificial na Prática",
    en: "Artificial Intelligence in Practice",
  },
  provider: "CAIXA",
  hours: 28,
  completed: "2026-02",
};

export const pythonCourse: Course = {
  name: { pt: "Imersão Dados com Python II", en: "Data Immersion with Python II" },
  hours: 4,
  completed: "2026-02",
};

export const toeic: Course = {
  name: { pt: "TOEIC Listening & Reading", en: "TOEIC Listening & Reading" },
  result: { pt: "Nível B1, inglês intermediário", en: "Level B1, intermediate English" },
  completed: "2025-12",
};

export const powerBiCourse: Course = {
  name: { pt: "Power BI", en: "Power BI" },
  provider: "Senai",
  hours: 32,
  completed: "2025-05",
};

/** Do mais recente para o mais antigo. */
export const courses: Course[] = [aiCourse, pythonCourse, toeic, powerBiCourse];
