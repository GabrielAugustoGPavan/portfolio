import type { ReactNode } from "react";

type EntryProps = {
  title: string;
  details: string[];
  children: ReactNode;
};

/** Item de projeto ou experiência: identificação à esquerda, conteúdo à direita. */
export function Entry({ title, details, children }: EntryProps) {
  return (
    <article className="grid gap-x-12 gap-y-6 border-t border-divider py-9 first:border-t-0 first:pt-0 last:pb-0 lg:grid-cols-entry">
      <header>
        <h3 className="text-heading text-balance">{title}</h3>
        {details.map((detail) => (
          <p key={detail} className="mt-2 text-muted">
            {detail}
          </p>
        ))}
      </header>
      <div className="max-w-[68ch] space-y-6">{children}</div>
    </article>
  );
}

export function EntryList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-trace">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
