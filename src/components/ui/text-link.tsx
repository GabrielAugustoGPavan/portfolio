import type { ReactNode } from "react";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function TextLink({ href, children, className = "" }: TextLinkProps) {
  return (
    <a
      href={href}
      className={`text-trace underline decoration-1 underline-offset-4 transition-colors duration-200 hover:text-foreground ${className}`}
    >
      {children}
    </a>
  );
}
