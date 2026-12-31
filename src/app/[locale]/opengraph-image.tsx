import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { profile } from "@/content/profile";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { signalHeight, toSignal } from "@/lib/signal";

export const alt = profile.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// A imagem é gerada fora do CSS do site, por isso repete as cores dos tokens.
const colors = { background: "#07110f", foreground: "#eaf2f0", trace: "#6fd6c4", signal: "#ff7a45" };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type ImageProps = { params: Promise<{ locale: string }> };

export default async function OpenGraphImage({ params }: ImageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const { hero } = getDictionary(locale);
  const { path, width } = toSignal("GP", 65);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: colors.background,
          color: colors.foreground,
        }}
      >
        <div style={{ display: "flex", fontSize: 36 }}>{profile.name}</div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.1, maxWidth: 960 }}>
          {hero.title}
        </div>
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <svg width={width} height={signalHeight} viewBox={`0 0 ${width} ${signalHeight}`}>
            <path d={path} fill="none" stroke={colors.trace} strokeWidth={4} />
          </svg>
          <div
            style={{
              width: 20,
              height: 20,
              marginLeft: -10,
              marginBottom: -8,
              borderRadius: 10,
              background: colors.signal,
            }}
          />
        </div>
      </div>
    ),
    size,
  );
}
