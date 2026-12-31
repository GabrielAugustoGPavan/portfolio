import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { archivo } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Página não encontrada | Page not found",
};

const linkClass =
  "inline-flex min-h-11 items-center text-trace underline underline-offset-4 hover:text-foreground";

// Esta página não recebe o idioma da rota, por isso mostra os dois.
export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={archivo.variable}>
      <body>
        <main>
          <Container className="grid gap-12 py-24 sm:grid-cols-2">
            <div>
              <h1 className="text-title">Página não encontrada</h1>
              <p className="mt-4 text-muted">O endereço pode ter mudado ou sido digitado errado.</p>
              <Link href="/pt" className={linkClass}>
                Ir para a página inicial
              </Link>
            </div>
            <div lang="en">
              <h2 className="text-title">Page not found</h2>
              <p className="mt-4 text-muted">The address may have changed or been mistyped.</p>
              <Link href="/en" className={linkClass}>
                Go to the home page
              </Link>
            </div>
          </Container>
        </main>
      </body>
    </html>
  );
}
