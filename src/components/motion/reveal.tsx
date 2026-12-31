"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
};

/** Sobe o conteúdo alguns pixels na primeira vez que ele aparece. O texto nunca fica invisível. */
export function Reveal({ children, className = "" }: RevealProps) {
  return (
    <m.div
      initial={{ y: 24 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`motion-reduce:transform-none! noscript:transform-none! ${className}`}
    >
      {children}
    </m.div>
  );
}
