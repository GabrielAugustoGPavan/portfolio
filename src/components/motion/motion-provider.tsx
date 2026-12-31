"use client";

import { LazyMotion } from "motion/react";
import type { ReactNode } from "react";

// O código de animação chega depois do conteúdo, em um arquivo separado.
const loadFeatures = () => import("./features").then((module) => module.default);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
