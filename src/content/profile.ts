import type { Localized } from "@/i18n/config";

type Profile = {
  name: string;
  shortName: string;
  location: Localized;
  email: string;
  linkedin: string;
  github: string;
};

export const profile: Profile = {
  name: "Gabriel Augusto Pavan",
  shortName: "Gabriel Pavan",
  location: { pt: "Americana, SP", en: "Americana, São Paulo, Brazil" },
  email: "gabrielvagaspavan@gmail.com",
  linkedin: "https://www.linkedin.com/in/gabrielpavann/",
  github: "https://github.com/GabrielAugustoGPavan",
};
