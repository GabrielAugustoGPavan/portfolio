import Link from "next/link";
import type { ReactNode } from "react";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function TextLink({ href, children, className = "" }: TextLinkProps) {
  // Dentro do site, o Link troca de página sem recarregar.
  const Element = href.startsWith("/") ? Link : "a";

  return (
    <Element
      href={href}
      className={`text-trace underline decoration-1 underline-offset-4 transition-colors duration-200 hover:text-foreground ${className}`}
    >
      {children}
    </Element>
  );
}
