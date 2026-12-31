"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { languageTags, locales, type Locale } from "@/i18n/config";

const names: Record<Locale, string> = { pt: "Português", en: "English" };

type LocaleSwitchProps = {
  current: Locale;
  label: string;
};

export function LocaleSwitch({ current, label }: LocaleSwitchProps) {
  // Mantém a pessoa na mesma página ao trocar de idioma.
  const rest = usePathname().split("/").slice(2).join("/");

  return (
    <nav aria-label={label}>
      <ul className="flex border border-control">
        {locales.map((locale) => (
          <li key={locale}>
            <Link
              href={rest ? `/${locale}/${rest}` : `/${locale}`}
              hrefLang={languageTags[locale]}
              lang={languageTags[locale]}
              aria-label={`${locale.toUpperCase()}, ${names[locale]}`}
              aria-current={locale === current ? "page" : undefined}
              className="flex size-11 items-center justify-center text-sm font-semibold uppercase transition-colors duration-200 hover:text-trace aria-[current=page]:bg-foreground aria-[current=page]:text-background"
            >
              {locale}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
