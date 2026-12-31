import type { ReactNode } from "react";
import { signalHeight, toSignal } from "@/lib/signal";

type SignalTraceProps = {
  text: string;
  children?: ReactNode;
};

/** Linha de sinal horizontal. Começa no trilho da esquerda e termina no ponto laranja. */
export function SignalTrace({ text, children }: SignalTraceProps) {
  const { path, width } = toSignal(text);

  return (
    <div aria-hidden="true" className="relative -ml-3 h-8 sm:-ml-4 sm:h-10 lg:-ml-6 lg:h-14">
      <svg
        viewBox={`0 0 ${width} ${signalHeight}`}
        preserveAspectRatio="none"
        className="size-full overflow-visible"
      >
        <path
          d={path}
          fill="none"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          className="stroke-trace"
        />
      </svg>
      {children}
      <span className="absolute -right-1.5 -bottom-1 size-3 rounded-full bg-signal" />
    </div>
  );
}
