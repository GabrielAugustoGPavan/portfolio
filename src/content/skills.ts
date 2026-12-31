import type { Localized } from "@/i18n/config";
import { powerBiCourse, pythonCourse, toeic } from "./education";
import { itInternship } from "./experience";
import { deviceBooking, veterinaryClinic } from "./projects";

export type Skill = {
  name: Localized;
  /** Onde foi usada ou estudada. Fica de fora quando ainda não foi confirmado. */
  evidence?: Localized;
};

export type SkillGroup = {
  title: Localized;
  skills: Skill[];
};

const same = (name: string): Localized => ({ pt: name, en: name });

export const skillGroups: SkillGroup[] = [
  {
    title: { pt: "Desenvolvimento", en: "Development" },
    skills: [
      { name: same("React"), evidence: deviceBooking.title },
      { name: same("TypeScript"), evidence: deviceBooking.title },
      { name: same("JavaScript") },
      { name: same("HTML") },
      { name: same("CSS") },
    ],
  },
  {
    title: { pt: "Dados", en: "Data" },
    skills: [
      {
        name: { pt: "Modelagem de tabelas", en: "Table design" },
        evidence: veterinaryClinic.title,
      },
      { name: { pt: "Python básico", en: "Basic Python" }, evidence: pythonCourse.name },
      {
        name: same("Power BI"),
        evidence: {
          pt: `Curso de ${powerBiCourse.hours} horas no Senai`,
          en: `${powerBiCourse.hours}-hour course at Senai`,
        },
      },
    ],
  },
  {
    title: { pt: "Suporte de TI", en: "IT support" },
    skills: [
      {
        name: { pt: "Hardware, redes e impressoras", en: "Hardware, networks and printers" },
        evidence: itInternship.role,
      },
      {
        name: { pt: "Atendimento a usuários", en: "User support" },
        evidence: itInternship.role,
      },
      { name: { pt: "Pacote Office", en: "Microsoft Office" } },
    ],
  },
  {
    title: { pt: "Idiomas", en: "Languages" },
    skills: [{ name: { pt: "Inglês B1", en: "English B1" }, evidence: toeic.name }],
  },
];
