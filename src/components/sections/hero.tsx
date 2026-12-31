import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { DrawOnce } from "@/components/motion/draw-once";
import { SignalRail } from "@/components/motion/signal-rail";
import { SignalTrace } from "@/components/ui/signal-trace";
import type { Dictionary } from "@/i18n/dictionaries/pt";

type HeroProps = {
  text: Dictionary["hero"];
  email: string;
};

export function Hero({ text, email }: HeroProps) {
  return (
    <section>
      <Container className="pt-12 sm:pt-16 lg:pt-20">
        <h1 className="max-w-[17ch] text-display">{text.title}</h1>
        <div className="mt-10 lg:mt-12">
          {/* As iniciais de Gabriel Pavan em binário. */}
          <SignalTrace text="GP">
            <DrawOnce />
          </SignalTrace>
          <div className="relative pt-9 pb-14 sm:pb-18 lg:grid lg:grid-cols-entry lg:gap-x-12 lg:pt-12 lg:pb-20">
            <SignalRail />
            <div className="max-w-[34rem] lg:col-start-2">
              <p>{text.intro}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <ButtonLink href={`mailto:${email}`}>{text.email}</ButtonLink>
                <p className="text-muted">{text.availability}</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
