"use client";

import * as m from "motion/react-m";

/** Cobre a linha de sinal e recua uma vez, dando a impressão de que ela está sendo desenhada. */
export function DrawOnce() {
  return (
    <m.span
      initial={{ scaleX: 1 }}
      animate={{ scaleX: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className="absolute -inset-1 origin-right bg-background motion-reduce:hidden noscript:hidden"
    />
  );
}
