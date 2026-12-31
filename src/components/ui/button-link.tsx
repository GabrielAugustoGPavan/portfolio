import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
};

export function ButtonLink({ href, children }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className="inline-flex min-h-12 items-center bg-signal px-6 font-semibold text-background transition-colors duration-200 hover:bg-foreground"
    >
      {children}
    </a>
  );
}
