export const locales = ["pt", "en"] as const;

export type Locale = (typeof locales)[number];

export type Localized = Record<Locale, string>;

/** Valor do atributo `lang` e do `hreflang` de cada idioma. */
export const languageTags: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en",
};

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
