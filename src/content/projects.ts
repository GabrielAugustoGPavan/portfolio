import type { Localized } from "@/i18n/config";

export type Project = {
  slug: string;
  title: Localized;
  summary: Localized;
  /** Obrigatório: deixa claro que o trabalho não foi individual. */
  participation: Localized;
  contributions: Localized[];
  technologies?: string[];
  result?: Localized;
};

export const deviceBooking: Project = {
  slug: "device-booking",
  title: {
    pt: "Sistema de agendamento de aparelhos",
    en: "Device booking system",
  },
  summary: {
    pt: "Sistema web para agendar os aparelhos de uma escola estadual, hoje usado pelos professores.",
    en: "A web system for booking a state school's devices, used by its teachers today.",
  },
  participation: {
    pt: "Participei da criação durante o estágio",
    en: "I took part in its creation during my internship",
  },
  contributions: [
    { pt: "Desenhei as telas.", en: "I designed the screens." },
    {
      pt: "Desenvolvi as funções de agendar, retirar e consultar.",
      en: "I developed the booking, pick-up and lookup features.",
    },
    {
      pt: "Fiz ajustes a partir do retorno dos usuários.",
      en: "I made adjustments based on user feedback.",
    },
  ],
  technologies: ["React", "TypeScript"],
};

export const veterinaryClinic: Project = {
  slug: "veterinary-clinic-database",
  title: {
    pt: "Banco de dados para clínica veterinária",
    en: "Veterinary clinic database",
  },
  summary: {
    pt: "Projeto acadêmico de banco de dados para uma clínica veterinária, feito na Fatec Americana.",
    en: "An academic database project for a veterinary clinic, built at Fatec Americana.",
  },
  participation: { pt: "Feito em trio", en: "Built by a team of three" },
  contributions: [
    {
      pt: "Esquematizei as tabelas do banco de dados.",
      en: "I designed the database tables.",
    },
  ],
  result: { pt: "Nota 10", en: "Grade: 10 out of 10" },
};

export const projects: Project[] = [deviceBooking, veterinaryClinic];
