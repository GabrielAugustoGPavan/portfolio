import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { profile } from "@/content/profile";
import type { Dictionary } from "@/i18n/dictionaries/pt";

export function SiteFooter({ text }: { text: Dictionary["layout"] }) {
  return (
    <footer className="border-t border-divider">
      <Container className="flex flex-wrap items-center justify-between gap-x-8 py-5 text-base">
        <p className="text-muted">{profile.name}</p>
        <TextLink href="#top" className="inline-flex min-h-11 items-center">
          {text.backToTop}
        </TextLink>
      </Container>
    </footer>
  );
}
