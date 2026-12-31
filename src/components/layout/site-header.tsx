import Link from "next/link";
import { Container } from "@/components/ui/container";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { sectionIds } from "@/lib/sections";
import { LocaleSwitch } from "./locale-switch";
import { MobileMenu } from "./mobile-menu";

export type NavItem = { href: string; label: string };

type SiteHeaderProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function SiteHeader({ locale, dictionary }: SiteHeaderProps) {
  const { layout } = dictionary;
  const items: NavItem[] = sectionIds.map((id) => ({
    href: `/${locale}#${id}`,
    label: dictionary[id].nav,
  }));

  return (
    <header>
      <Container className="flex items-center justify-between gap-x-4 py-5">
        <Link href={`/${locale}`} className="py-2.5 leading-6 font-bold hover:text-trace">
          {profile.shortName}
        </Link>
        <div className="flex items-center gap-3 lg:gap-8">
          <nav aria-label={layout.sections} className="hidden lg:block">
            <ul className="flex gap-6">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-base transition-colors duration-200 hover:text-trace"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <MobileMenu items={items} text={layout} />
          <LocaleSwitch current={locale} label={layout.language} />
        </div>
      </Container>
    </header>
  );
}
