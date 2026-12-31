import type { ReactNode } from "react";

/**
 * Trecho vertical da linha de sinal, na margem esquerda do conteúdo.
 * O elemento pai precisa ser `relative` e ficar dentro de um `Container`.
 */
export function Rail({ children }: { children?: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-y-0 -left-3 w-0.5 bg-divider sm:-left-4 lg:-left-6"
    >
      {children}
    </div>
  );
}
