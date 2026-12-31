import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SignalRail } from "@/components/motion/signal-rail";
import { Container } from "@/components/ui/container";
import type { SectionId } from "@/lib/sections";

type SectionProps = {
  id: SectionId;
  title: string;
  children: ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
  const titleId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={titleId}>
      <Container>
        <div className="relative py-14 sm:py-18 lg:py-20">
          <SignalRail />
          <h2 id={titleId} className="text-title">
            {title}
          </h2>
          <Reveal className="mt-8 lg:mt-12">{children}</Reveal>
        </div>
      </Container>
    </section>
  );
}
