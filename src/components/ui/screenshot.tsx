import Image, { type StaticImageData } from "next/image";

type ScreenshotProps = {
  image: StaticImageData;
  alt: string;
  sizes: string;
  /** Para a imagem que aparece antes da rolagem. */
  eager?: boolean;
  className?: string;
};

export function Screenshot({ image, alt, sizes, eager = false, className = "" }: ScreenshotProps) {
  return (
    <Image
      src={image}
      alt={alt}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className={`h-auto w-full border border-divider ${className}`}
    />
  );
}
