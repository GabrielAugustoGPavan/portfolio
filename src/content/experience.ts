import type { Localized } from "@/i18n/config";
import type { Period } from "@/lib/dates";

export type Experience = {
  role: Localized;
  program: Localized;
  place: Localized;
  period: Period;
  activities: Localized[];
  result?: Localized;
};

export const itInternship: Experience = {
  role: { pt: "Estagiário de TI", en: "IT Intern" },
  program: {
    pt: "PROATI, Projeto de Apoio à Tecnologia da Informação",
    en: "PROATI, an information technology support program",
  },
  place: {
    pt: "Escola estadual em Americana, SP",
    en: "State school in Americana, São Paulo, Brazil",
  },
  period: { start: "2026-05" },
  activities: [
    {
      pt: "Suporte técnico em hardware, redes e impressoras.",
      en: "Technical support for hardware, networks and printers.",
    },
    {
      pt: "Atendimento a professores e funcionários no uso de plataformas do governo, logins e equipamentos, com explicações passo a passo e sem termos técnicos.",
      en: "Help for teachers and staff with government platforms, logins and equipment, explained step by step and without technical terms.",
    },
    {
      pt: "Participação na criação do sistema de agendamento de aparelhos.",
      en: "Participation in the creation of the device booking system.",
    },
  ],
  result: {
    pt: "Estágio de 480 horas aprovado, com avaliação “Ótimo” do supervisor em todos os critérios.",
    en: "480-hour internship approved, rated “Ótimo” (excellent) by the supervisor on every criterion.",
  },
};

export const experiences: Experience[] = [itInternship];
