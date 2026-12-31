# Portfólio de Gabriel Augusto Pavan

Site pessoal em português e inglês: https://gabriel-pavan.vercel.app

## Tecnologias

Next.js (App Router), React, TypeScript, Tailwind CSS e Motion.

## Como funciona

- **Conteúdo separado da interface.** Os fatos ficam em `src/content` e os textos em `src/i18n`. Se faltar uma tradução, o TypeScript interrompe o build.
- **Páginas estáticas.** `/pt` e `/en` são geradas no build, sem banco de dados.
- **Linha de sinal.** O traço da abertura é "GP" em código ASCII. Ele desce pela margem com a rolagem e vira o eixo da linha do tempo.
- **Acessibilidade.** O site funciona por teclado, respeita a preferência por movimento reduzido e mantém todo o texto legível sem JavaScript.

## Como executar

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

Verificações: `npm run lint`, `npm run typecheck` e `npm run build`.

## Créditos

Desenvolvido com apoio do Claude Code.
