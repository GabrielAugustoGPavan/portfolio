import type { StaticImageData } from "next/image";
import type { Localized } from "@/i18n/config";
import { deviceBooking, type Project } from "./projects";
import conflicts from "./screenshots/device-booking-conflicts.webp";
import form from "./screenshots/device-booking-form.webp";
import mobile from "./screenshots/device-booking-mobile.webp";
import stations from "./screenshots/device-booking-stations.webp";
import week from "./screenshots/device-booking-week.webp";

export type Screenshot = {
  image: StaticImageData;
  alt: Localized;
};

export type CaseStudy = {
  project: Project;
  lead: Localized;
  cover: Screenshot;
  /** Obrigatório: diz que as telas não mostram dados reais. */
  screenshotsNote: Localized;
  problem: Localized;
  /** Obrigatório: com quem e com quais ferramentas o trabalho foi feito. */
  teamwork: Localized;
  solutions: { title: Localized; description: Localized; screenshot: Screenshot }[];
  results: Localized[];
  technologies: string[];
};

const deviceBookingStudy: CaseStudy = {
  project: deviceBooking,
  lead: {
    pt: "Professores reservam a Sala de Informática ou uma estação móvel de notebooks pelo navegador, sem disputar o mesmo horário.",
    en: "Teachers book the computer lab or a mobile laptop cart in the browser, without competing for the same time slot.",
  },
  cover: {
    image: week,
    alt: {
      pt: "Agenda semanal do sistema, com as reservas de cada aula e os recursos ainda livres.",
      en: "The system's weekly calendar, with the bookings for each class and the resources still available.",
    },
  },
  screenshotsNote: {
    pt: "As telas mostram dados fictícios, e o nome da escola foi ocultado.",
    en: "The screens are in Portuguese and show fictional data. The school's name has been removed.",
  },
  problem: {
    pt: "A escola tem uma Sala de Informática e estações móveis de notebooks e tablets, divididas entre vários professores. Cada aula precisa de um recurso livre, e a gestão precisa saber onde está cada estação e em que estado está cada aparelho.",
    en: "The school has a computer lab and mobile carts of laptops and tablets, shared by many teachers. Each class needs a resource that is free, and the school's management needs to know where each cart is and what condition each device is in.",
  },
  teamwork: {
    pt: "Trabalhei com um colega, e o código foi escrito com apoio do Claude Code, uma ferramenta de IA.",
    en: "I worked with a colleague, and the code was written with help from Claude Code, an AI tool.",
  },
  solutions: [
    {
      title: {
        pt: "Uma estação nunca fica com dois professores",
        en: "A cart never goes to two teachers",
      },
      description: {
        pt: "O formulário mostra o que está livre e quem reservou o resto. Ao confirmar, o banco de dados guarda uma linha única por recurso, data e aula. Se dois pedidos chegam juntos, só um é aceito.",
        en: "The form shows what is free and who booked the rest. On confirmation, the database stores a single unique row per resource, date and class. If two requests arrive together, only one is accepted.",
      },
      screenshot: {
        image: form,
        alt: {
          pt: "Formulário de agendamento: três recursos com horário livre e a Estação C já reservada por outro professor.",
          en: "Booking form: three resources are free, and Cart C is already booked by another teacher.",
        },
      },
    },
    {
      title: {
        pt: "A repetição semanal mostra os conflitos antes de gravar",
        en: "Weekly bookings show conflicts before saving",
      },
      description: {
        pt: "O servidor confere cada semana do período. Se alguma data estiver ocupada, nada é gravado: o professor vê a lista e decide se agenda só as datas livres ou muda o horário.",
        en: "The server checks every week in the period. If any date is taken, nothing is saved: the teacher sees the list and chooses whether to book only the free dates or change the time.",
      },
      screenshot: {
        image: conflicts,
        alt: {
          pt: "Aviso de que 2 de 6 datas já estão ocupadas, com a opção de agendar só as 4 livres.",
          en: "Notice that 2 of 6 dates are already taken, with the option to book only the 4 free ones.",
        },
      },
    },
    {
      title: {
        pt: "A localização vem da agenda, sem registro manual",
        en: "Location comes from the calendar, with no manual log",
      },
      description: {
        pt: "Uma versão anterior registrava a retirada e a devolução dos aparelhos. Essa etapa saiu: durante a aula, o sistema mostra a estação na sala da turma; fora dela, no lugar onde fica guardada.",
        en: "An earlier version logged when devices were picked up and returned. That step was removed: during a class, the system shows the cart in that class's room; otherwise, in the place where it is stored.",
      },
      screenshot: {
        image: stations,
        alt: {
          pt: "Tela de estações, que mostra onde cada uma está agora e quem está usando.",
          en: "Carts screen, showing where each one is now and who is using it.",
        },
      },
    },
    {
      title: {
        pt: "A mesma agenda no celular",
        en: "The same calendar on a phone",
      },
      description: {
        pt: "Em telas pequenas, a agenda abre no dia atual e o menu vira uma barra no rodapé.",
        en: "On small screens, the calendar opens on the current day and the menu becomes a bar at the bottom.",
      },
      screenshot: {
        image: mobile,
        alt: {
          pt: "Agenda do dia no celular, com o menu no rodapé.",
          en: "Daily calendar on a phone, with the menu at the bottom.",
        },
      },
    },
  ],
  results: [
    {
      pt: "Professores da escola usam o sistema hoje.",
      en: "The school's teachers use the system today.",
    },
    {
      pt: "A versão 4.1, de dezembro de 2026, passa em 189 verificações automáticas de ponta a ponta.",
      en: "Version 4.1, from December 2026, passes 189 automated end-to-end checks.",
    },
  ],
  technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
};

export const caseStudies: CaseStudy[] = [deviceBookingStudy];

export function findCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.project.slug === slug);
}

export const caseStudyPath = (study: CaseStudy) => `/projects/${study.project.slug}`;
