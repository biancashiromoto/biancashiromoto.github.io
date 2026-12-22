# Research: Topo e idioma

**Feature**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Date**: 2026-12-22

Versões conferidas no registro do npm e em nodejs.org em 2026-12-22.

## R1. Node e gerenciador de pacotes

- **Decision**: Node 26 (LTS ativa; 26.15.1 instalado) e npm 11, com `engines.node: ">=26"` e
  `.nvmrc` com `26`.
- **Rationale**: é a LTS atual, atende a todos os `engines` (Vite 8, Vitest 5, plugin-react 6).
- **Alternatives considered**: Node 24 (LTS de manutenção, funciona, mas sem motivo para ficar
  atrás); pnpm/yarn (mais uma ferramenta sem ganho num projeto deste tamanho).

## R2. Versões da stack e compatibilidade

| Pacote | Versão | Observação |
|---|---|---|
| vite | 8.4.x | |
| @vitejs/plugin-react | 6.4.x | exige vite ^8 |
| react, react-dom | 19.3.x | |
| typescript | **6.0.x** | a 7.x existe, mas o `typescript-eslint` 8.77 aceita só `<6.1` |
| sass | **1.109.x** | a 2.x existe, mas o Vite 8 declara `sass@^1.70.0` (ajuste na implementação, 2026-12-22) |
| vitest, @vitest/coverage-v8 | 5.1.x | |
| jsdom | 31.x | |
| @playwright/test | 1.66.x | |
| eslint, @eslint/js | **9.39.x** | a 10.x existe, mas o `eslint-plugin-jsx-a11y` 6.10 aceita só até ^9 |

- **Decision**: fixar TypeScript 6.0 e ESLint 9 até os plugins acompanharem.
- **Rationale**: instalar versões fora do intervalo de `peerDependencies` gera avisos e pode
  quebrar o lint em atualizações silenciosas.
- **Alternatives considered**: TS 7 + ESLint 10 com `--legacy-peer-deps` (rejeitado: frágil);
  tirar o `jsx-a11y` (rejeitado: a constituição pede lint de acessibilidade em JSX).

## R3. Testes de acessibilidade automáticos (componentes)

- **Decision**: usar `axe-core` diretamente, com um helper de ~10 linhas em
  `src/test/axe.ts` que roda `axe.run(container)` e falha se houver violações.
- **Rationale**: `vitest-axe` (pré-aprovado) está em 0.1.0 e sem publicação desde 2025-01; o
  `axe-core` já é pré-aprovado e o helper evita uma dependência parada (princípio V).
- **Alternatives considered**: `vitest-axe` (parado, risco de quebrar com Vitest 5);
  `jest-axe` (feito para Jest).

## R4. Dependências fora da lista pré-aprovada (justificativa — princípio II)

| Pacote | Problema resolvido | Alternativas avaliadas | Custo |
|---|---|---|---|
| `@testing-library/dom` | é `peerDependency` obrigatória do `@testing-library/react` 16 | nenhuma: sem ele o pré-aprovado não instala | só dev |
| `@testing-library/user-event` | simula teclado e mouse como um navegador (Tab, Esc, hover, foco), necessário para testar FR-019, FR-023, FR-024 e FR-028 | `fireEvent` (não move foco com Tab nem dispara a sequência real de eventos; testes ficariam frágeis) | só dev, mantido pela mesma org |
| `@fontsource/jetbrains-mono` | fonte servida pelo próprio site, sem pedir nada ao Google a cada visita | Google Fonts (envia o IP de quem visita ao Google e depende de serviço externo); copiar os `.woff2` à mão (sem versão, licença a rastrear manualmente) | ~2 arquivos `.woff2` por peso realmente baixados (por `unicode-range`); licença OFL-1.1 |
| `@types/node` | tipos do Node para `vite.config.ts`, `playwright.config.ts` e testes em `e2e/` (`process.env`, `node:*`); é dependência opcional declarada pelo Vitest | separar a configuração de tipos dos arquivos de config (mais um arquivo para um problema pequeno) | só dev; incluído no ajuste pós-análise de 2026-12-22 |
| `eslint-config-prettier` | desliga regras do ESLint que brigam com o Prettier | ajustar regras à mão (frágil) | só dev; entra como "plugin de ESLint necessário" da constituição |

Plugins de ESLint escolhidos (lista mínima): `@eslint/js`, `typescript-eslint`,
`eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`, `eslint-config-prettier`.
Ficam de fora: `eslint-plugin-react` (o TypeScript e o react-hooks cobrem o necessário),
`eslint-plugin-react-refresh` e `globals` (sem uso real aqui).

## R5. Internacionalização (PT | EN)

- **Decision**: dicionário tipado em `src/i18n/messages.ts` (`pt` e `en` com as mesmas chaves,
  garantidas pelo tipo) e um Context React com `lang` e `setLang`. Sem biblioteca.
- **Rationale**: são ~30 textos e dois idiomas, sem plural nem formatação de datas nesta
  feature; uma biblioteca seria overengineering (princípio V).
- **Alternatives considered**: `react-i18next` / `react-intl` (pesadas para o caso; rejeitadas).

## R6. Idioma inicial, persistência e efeitos no documento

- **Decision**:
  - Detecção: `navigator.languages[0] ?? navigator.language`; começa com `pt` (sem diferenciar
    maiúsculas) → `pt`; senão `en`.
  - Persistência: `localStorage`, chave `lang`, valores `pt` ou `en`; leitura e escrita em
    `try/catch` (FR-013); valor diferente é ignorado.
  - Ao trocar: `document.documentElement.lang` = `pt-BR` ou `en`; `document.title` traduzido.
  - O idioma inicial é calculado em `main.tsx` e aplicado ao `<html>` antes do primeiro
    render do React, para o conteúdo já nascer no idioma certo (o `index.html` sai com
    `lang="pt-BR"`, que vale só para o `<noscript>`).
- **Rationale**: recursos nativos; atende FR-008 a FR-013 e o pronunciamento correto pelo
  leitor de tela (FR-010).
- **Alternatives considered**: cookie (sem servidor, não traz vantagem); parâmetro na URL
  (`?lang=`) — fora do pedido.

## R7. Tooltip acessível (FR-016 a FR-020, FR-022)

- **Decision**: componente próprio. O tooltip é um elemento `aria-hidden="true"` dentro do
  link/botão (o nome acessível vem do `aria-label`), sem atributo `title`.
  - Aparece com `pointerenter` (só em `@media (hover: hover)`) e com foco quando o elemento
    casa com `:focus-visible` (assim um toque não mostra o tooltip).
  - Permanece com o ponteiro sobre o tooltip (o tooltip é filho do elemento e há uma "ponte"
    invisível entre os dois).
  - Esc esconde até o próximo `pointerenter`/foco, sem mover o foco.
  - Perto da borda: ao abrir, mede o retângulo e desloca horizontalmente para caber na tela
    com margem de 8px.
- **Rationale**: atende WCAG 1.4.13 (dispensável, "hoverable", persistente) com pouco código.
- **Alternatives considered**: Floating UI (dependência para um caso simples); CSS anchor
  positioning (suporte ainda desigual entre navegadores); `title` nativo (não atende Esc nem
  foco, e duplicaria a dica).

## R8. Menu do CV (FR-021 a FR-027)

- **Decision**: padrão "disclosure": `<button aria-expanded>` + `<ul>` com dois `<a>`
  (`target="_blank" rel="noopener noreferrer"`, `lang` e `hreflang`). Fecha com Esc (foco volta
  ao botão), `pointerdown` fora do contêiner e `focusout` cujo destino está fora.
- **Rationale**: é o que o protótipo especifica ("sem role=menu") e o padrão recomendado para
  conjuntos de links.
- **Alternatives considered**: ARIA menu button com setas (rejeitado na spec).

## R9. PDFs do currículo

- **Decision**: `public/cv/bianca-shiromoto-cv-pt.pdf` e `public/cv/bianca-shiromoto-cv-en.pdf`.
  Até a dona fornecer os reais, ficam PDFs provisórios com texto fictício
  ("Currículo provisório — dados fictícios"). Uma tarefa bloqueante final troca pelos reais
  (FR-027).
- **Rationale**: arquivos estáticos servidos pelo GitHub Pages; URLs estáveis.
- **Alternatives considered**: importar os PDFs pelo bundler (URL com hash muda a cada versão;
  pior para quem salva o link).

## R10. Foto de perfil

- **Decision**: baixar uma única vez a foto de perfil pública em 280×280 (2× os 140px) pelo
  endereço do perfil (`github.com/<usuário>.png?size=280`, que não contém o identificador
  numérico) e guardar em `src/assets/foto-perfil.png`, processada pelo Vite.
- **Rationale**: atende FR-007 (funciona com o GitHub fora do ar) e a decisão de privacidade
  da spec.
- **Alternatives considered**: carregar do GitHub a cada visita (rejeitado na spec).

## R11. Ícones

- **Decision**: SVGs inline em componentes React: GitHub, LinkedIn e "abre em nova guia"
  ("arrow-up-right-from-square"), tirados do Font Awesome Free 6 (CC BY 4.0), com o comentário
  de atribuição do próprio Font Awesome no arquivo. Todos `aria-hidden="true"`.
- **Rationale**: sem dependência; a licença é cumprida pelo comentário embutido. Os caminhos
  vêm da fonte original, não do código do protótipo (princípio IV).
- **Alternatives considered**: `react-icons` / `@fortawesome/*` (dependência para 3 ícones);
  Simple Icons (não inclui mais o logotipo do LinkedIn).

## R12. Layout, telas e seletor fixo

- **Decision**:
  - Ponto de quebra de 860px por container query (`container-type: inline-size` no `<body>`
    ou no contêiner raiz), como no protótipo.
  - Ordem visual diferente no computador e no celular via `grid-template-areas`: o DOM segue
    a ordem de leitura (nome → cargo → links → bio); só a imagem decorativa do notebook muda
    de lugar, o que não afeta a ordem lida (WCAG 1.3.2).
  - Seletor fixo: um `IntersectionObserver` observa o fim da primeira tela e liga a classe
    "preso" (`position: sticky; top: 0`) — sem ouvir `scroll`. `scroll-padding-top: 3.75rem`
    no `html` (FR-014).
  - Botão de próxima seção (só até 860px): rola até a tela da bio (suave, ou instantâneo com
    movimento reduzido) e move o foco para ela (`tabindex="-1"`).
- **Rationale**: CSS nativo e uma API do navegador; nada de bibliotecas.
- **Alternatives considered**: renderizar o topo duas vezes com `display:none` (duplica
  conteúdo e testes); ouvir `scroll` (custo a cada quadro).

## R13. Sem JavaScript (FR-031)

- **Decision**: `<noscript>` no `index.html` com a mensagem em PT e EN e links de GitHub e
  LinkedIn, estilizado com CSS inline mínimo.
- **Rationale**: nativo, zero custo.
- **Alternatives considered**: gerar o HTML do topo no build (rejeitado na spec).

## R14. Ferramentas de qualidade (constituição v1.1.0)

- **Decision**: ESLint em configuração "flat" (`eslint.config.js`); Prettier padrão (só
  `.prettierignore`); Husky 9 (`prepare: husky`) com `pre-commit` → `npm run lint && npm run
  format:check` e `pre-push` → `npm run typecheck && npm run test:coverage`. Cobertura com
  limites de 80% em linhas, ramos, funções e instruções no `vitest.config`, cobrindo
  `src/**` menos `main.tsx`, tipos e arquivos de teste.
- **Rationale**: é exatamente o que a constituição pede, sem `lint-staged` (projeto pequeno).
- **Alternatives considered**: `lint-staged` (não pré-aprovado; ganho pequeno).

## R15. Testes no navegador (Playwright)

- **Decision**: Playwright contra o build (`vite preview`), com dois projetos: Chromium
  desktop (1280×800) e Chromium com viewport de celular (375×667). Locale configurado por
  teste (`fr-FR`, `pt-BR`) para FR-008. Nova guia verificada com `context.waitForEvent('page')`.
  Acessibilidade com `@axe-core/playwright` nos dois idiomas e com o menu aberto.
- **Rationale**: cobre os critérios de "pronto" sem multiplicar o tempo; leitor de tela e
  zoom ficam no roteiro manual (princípio III).
- **Alternatives considered**: também Firefox e WebKit (mais lento; pode entrar depois, no CI).
