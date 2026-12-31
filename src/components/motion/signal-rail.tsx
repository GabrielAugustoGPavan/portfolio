"use client";

import { useScroll } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import { Rail } from "@/components/ui/rail";

/** Trecho da linha de sinal que se acende conforme a rolagem passa por ele. */
export function SignalRail() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start center", "end center"],
  });

  return (
    <Rail>
      <div ref={track} className="absolute inset-0">
        <m.div
          style={{ scaleY: scrollYProgress }}
          className="size-full origin-top bg-trace motion-reduce:transform-none!"
        />
      </div>
    </Rail>
  );
}
