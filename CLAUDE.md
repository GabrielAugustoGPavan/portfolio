# Portfólio de Gabriel Augusto Pavan

Site pessoal em português e inglês para recrutadores e empresas com vagas de estágio em desenvolvimento de software e TI. Responda a Gabriel em português do Brasil.

O plano completo está em `docs/PLANEJAMENTO.md`, que fica fora do repositório público. Leia-o antes de começar uma etapa e atualize-o quando uma decisão mudar.

## Processo

- Não implemente nada antes de Gabriel aprovar o planejamento.
- Trabalhe em uma etapa do cronograma por vez. Ao terminar, mostre o resultado e espere a aprovação.
- Explique as decisões técnicas relevantes e o motivo de cada uma.
- Não publique em produção sem um pedido explícito. O site atual, https://gabriel-pavan.vercel.app, pode já ter sido enviado a recrutadores.
- Na Vercel, altere somente o projeto `gabriel-pavan`. O outro projeto do mesmo time é o sistema de uma escola, em uso.

## Conteúdo

- Nunca invente experiência, projeto, métrica, tecnologia, depoimento ou data.
- Todo fato vem do currículo ou de uma confirmação de Gabriel. Na dúvida, pergunte.
- Se faltar uma informação, omita o item. Não publique texto provisório ou fictício.
- Preserve o grau de participação: ele *participou* da criação do sistema de agendamento, e o banco de dados da clínica foi feito em trio, com ele responsável por esquematizar as tabelas.
- O site se dirige a qualquer empresa. Não cite empresas específicas.
- Contatos públicos: `gabrielvagaspavan@gmail.com`, https://www.linkedin.com/in/gabrielpavann/ e https://github.com/GabrielAugustoGPavan.
- Telas do sistema da escola só entram com dados de demonstração e sem o nome da escola.
- Um projeto só ganha estudo de caso (`src/content/case-studies.ts`) quando houver material real. Diga com quem e com quais ferramentas o trabalho foi feito.
- Não atribua nível ou porcentagem às competências. O currículo diz "Python básico" e inglês B1.
- Não publique nem versione telefone, idade, estado civil, nome da escola ou dados de professores e alunos.
- Não use logotipos de empresas sem autorização.

## Tecnologias

Next.js (App Router), React, TypeScript em modo estrito, Tailwind CSS e Motion.

- Consulte a documentação da versão instalada antes de usar uma API do Next.js.
- Antes de adicionar uma dependência, explique por que a plataforma ou o código existente não resolve e peça aprovação.

## Comandos

- `npm run dev`: desenvolvimento, em http://localhost:3000
- `npm run lint`, `npm run typecheck` e `npm run build`: verificações obrigatórias
- `npm run start`: serve o resultado do build

## Código

- Use Server Components por padrão. Coloque `"use client"` só no menor componente que precisa de interação.
- Mantenha as páginas estáticas. A inicial é refeita uma vez por dia, para a marca de hoje na linha do tempo avançar.
- Não use `any`.
- Fatos ficam em `src/content`; textos de interface, em `src/i18n/dictionaries`. Não escreva textos visíveis direto nos componentes.
- As dependências seguem o sentido `app` → `sections` → `ui`. Componentes de `ui` não importam conteúdo.
- Só `src/components/motion` importa Motion.
- Extraia um componente quando ele for usado duas vezes ou isolar uma interação.
- Nomes de código em inglês. Comentários em português, só para explicar um motivo que o código não mostra.

## Idiomas

- Rotas `/pt` e `/en`. `/` redireciona para `/pt`, e `/?lang=en` para `/en`.
- Todo texto novo entra nos dois idiomas na mesma alteração.
- O inglês deve soar natural, sem tradução literal e sem ampliar o que o português afirma.

## Design

- Futurista e tecnológico pela precisão, com aparência elegante e profissional.
- O elemento marcante é a linha de sinal: na abertura ela desenha "GP" em ASCII (`src/lib/signal.ts`), desce pela margem e vira o eixo da linha do tempo. Não acrescente outros efeitos que disputem atenção com ela.
- Use os tokens de `globals.css`. Não coloque cores soltas nos componentes.
- `signal` marca a ação principal e o momento atual; `trace` marca a linha, os links e o foco.

## Animações

- Anime somente `transform` e `opacity`. Use CSS para mudanças simples de estado.
- O texto deve ser legível sem JavaScript e nunca começar invisível.
- Respeite `prefers-reduced-motion`.

## Qualidade

Uma etapa só está concluída quando:

- o lint, a verificação de tipos e o build passam;
- as páginas foram vistas em 320, 768 e 1280 px, nos dois idiomas;
- a navegação por teclado funciona e o foco é visível;
- não há erros no console.

Metas: WCAG 2.2 AA; Lighthouse em celular com 95 ou mais nas quatro categorias; LCP até 2,5 s; CLS até 0,1. Informe os números medidos, inclusive quando a meta não for atingida.
