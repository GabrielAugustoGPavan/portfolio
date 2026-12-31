import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { shareImage } from "@/lib/share-image";

export { shareImageAlt as alt, shareImageSize as size } from "@/lib/share-image";
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type ImageProps = { params: Promise<{ locale: string }> };

export default async function HomeImage({ params }: ImageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return shareImage(getDictionary(locale).hero.title);
}
