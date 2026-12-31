export const mainContentId = "conteudo";

export function SkipLink({ children }: { children: string }) {
  return (
    <a
      href={`#${mainContentId}`}
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-10 focus:bg-foreground focus:px-4 focus:py-3 focus:text-background"
    >
      {children}
    </a>
  );
}
