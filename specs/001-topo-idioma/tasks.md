---

description: "Tarefas da feature 001 — Topo e idioma"
---

# Tasks: Topo e idioma

**Input**: [Design documents](./)

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ui-contract.md,
quickstart.md

**Status**: Approved

Aprovado por: Bianca em 2026-12-22

**Tests**: obrigatórios pela constituição (princípio III e "Fluxo de trabalho"): cada tarefa de
código entrega o código **e** os testes do arquivo `*.test.ts(x)` ao lado. Escrever testes
antes não é obrigatório. Testes verificam comportamento, não existem só pela cobertura.

**Organization**: tarefas agrupadas por história de usuário (US1, US2, US3 da spec).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência de tarefa pendente)
- **[Story]**: história da spec a que a tarefa pertence
- Caminhos relativos à raiz do repositório (projeto único, ver plan.md)

## Regras para quem implementa

- Referências permitidas: `specs/001-topo-idioma/*` e `design/`. **Não** ler nada da branch
  principal (princípio VIII). Não copiar código dos `.dc.html`; ler deles só textos, tokens e
  medidas (princípio IV).
- Localizar elementos nos testes por papel e nome acessível do
  [contracts/ui-contract.md](./contracts/ui-contract.md).
- Nenhum workflow de deploy (princípio VII). Nenhum telefone, IP, token ou ID fora dos PDFs
  reais (princípio VI).

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: criar o projeto e as ferramentas de qualidade da constituição v1.1.0.

- [X] T001 Criar `package.json` (nome `biancashiromoto-portfolio`, `private`, `type: module`, `engines.node: ">=26"`), `.nvmrc` com `26` e `.gitignore` (node_modules, dist, coverage, test-results, playwright-report); instalar as versões de research.md R2 e R4: dependências `react`, `react-dom`, `@fontsource/jetbrains-mono`; dev `vite`, `@vitejs/plugin-react`, `typescript@~6.0`, `sass`, `@types/react`, `@types/react-dom`, `@types/node`, `vitest`, `@vitest/coverage-v8`, `jsdom`, `@testing-library/react`, `@testing-library/dom`, `@testing-library/user-event`, `axe-core`, `@playwright/test`, `@axe-core/playwright`, `eslint@^9`, `@eslint/js@^9`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`, `eslint-config-prettier`, `prettier`, `husky`; scripts `dev`, `build` (`tsc --noEmit && vite build`), `preview`, `lint`, `format`, `format:check`, `typecheck` (`tsc --noEmit`), `test`, `test:coverage`, `test:e2e`, `prepare` (`husky`) em package.json
- [X] T002 Criar `tsconfig.json` (strict, `jsx: react-jsx`, `moduleResolution: bundler`, `noEmit`, tipos `vite/client` e `node`, sem `vitest/globals` (os testes importam `describe`, `it` e `expect` de `vitest`), inclui `src`, `e2e` e arquivos de config) e `src/vite-env.d.ts` com a declaração de `*.module.scss`
- [X] T003 Criar `vite.config.ts` com `@vitejs/plugin-react`, `base: '/'` e bloco `test` do Vitest: `environment: 'jsdom'`, `setupFiles: ['src/test/setup.ts']`, `include: ['src/**/*.test.{ts,tsx}']`, cobertura v8 com `include: ['src/**']`, `exclude` de `src/main.tsx`, `src/test/**`, `**/*.d.ts` e testes, e `thresholds` de 80 em `lines`, `branches`, `functions` e `statements` em vite.config.ts
- [X] T004 [P] Criar `eslint.config.js` (flat config) com `@eslint/js` recommended, `typescript-eslint` recommended, `eslint-plugin-react-hooks` recommended, `eslint-plugin-jsx-a11y` recommended e `eslint-config-prettier` por último; ignorar `dist`, `coverage`, `playwright-report`, `test-results`, `design` em eslint.config.js
- [X] T005 [P] Criar `.prettierignore` (dist, coverage, playwright-report, test-results, design, `*.pdf`) sem `.prettierrc` (configuração padrão) em .prettierignore
- [X] T006 Configurar Husky: `.husky/pre-commit` com `npm run lint && npm run format:check` e `.husky/pre-push` com `npm run typecheck && npm run test:coverage` em .husky/
- [X] T007 [P] Criar `playwright.config.ts` com `testDir: 'e2e'`, `webServer` rodando `npm run build && npm run preview -- --port 4173 --strictPort`, `baseURL` `http://localhost:4173` e dois projetos Chromium: `desktop` (1280×800) e `mobile` (375×667, `isMobile`, `hasTouch`); instalar o navegador com `npx playwright install chromium` e conferir que `npx playwright test --list` funciona em playwright.config.ts
- [X] T008 Criar `index.html` com `<html lang="pt-BR">`, `<meta charset>`, `<meta name="viewport" content="width=device-width, initial-scale=1">`, `<title>` em português (data-model.md Messages.documentTitle), `<div id="root">` e `<script type="module" src="/src/main.tsx">` em index.html

**Checkpoint**: `npm install`, `npm run lint`, `npm run format:check` e `npm run typecheck` rodam (ainda sem código de app).

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: estilos base, idioma e infraestrutura de testes usados por todas as histórias.

**⚠️ CRITICAL**: nenhuma história começa antes desta fase terminar.

- [X] T009 [P] Criar `src/styles/_tokens.scss` com os tokens de `design/Doc-fundamentos.dc.html` e `design/Doc-comportamento.dc.html` (cores, fonte, tamanhos, raios, espaços, `--size-content`, `--size-margin`, `--size-touch`, `--duration-hover`) como CSS custom properties em `:root`, reescritos (não colados) em src/styles/_tokens.scss
- [X] T010 [P] Criar `src/styles/_fonts.scss` importando `@fontsource/jetbrains-mono/400.css` e `@fontsource/jetbrains-mono/700.css` em src/styles/_fonts.scss
- [X] T011 Criar `src/styles/global.scss` (usa T009 e T010): reset mínimo, `html` com `scroll-snap-type: y proximity` e `scroll-padding-top: 3.75rem`, `body` com fundo, cor e fonte dos tokens, `container-type: inline-size` no contêiner raiz, foco visível de 2px ciano com `outline-offset: 3px` em links e botões, hover só em `@media (hover: hover)`, e `@media (prefers-reduced-motion: reduce)` zerando animações, transições e `scroll-behavior` em src/styles/global.scss
- [X] T012 [P] Criar `src/test/setup.ts` (limpeza do Testing Library após cada teste; mocks de `window.matchMedia`, `IntersectionObserver` e `Element.prototype.scrollIntoView` controláveis pelos testes; `localStorage` limpo entre testes) e `src/test/axe.ts` com `expectNoAxeViolations(container)` que roda `axe-core` e falha listando as violações (research.md R3) em src/test/
- [X] T013 [P] Criar `src/i18n/messages.ts` com o tipo `Messages` e os dicionários `pt` e `en` com todas as chaves de data-model.md Messages (`documentTitle`, `role`, `bio`, `photoAlt`, `languageGroupLabel`, `newTabSuffix`, `cvButtonLabel`, `cvTooltip`, `nextToAbout`, `aboutLabel`), textos de cargo e bio copiados do protótipo em `design/I-desktop.dc.html`, e teste em `src/i18n/messages.test.ts` que garante as mesmas chaves e nenhum texto vazio nos dois idiomas
- [X] T014 [P] Criar `src/i18n/language.ts` com `Language` (data-model.md Language.valores), `toDocumentLang` (data-model.md Language.código), `detectBrowserLanguage` (só a primeira língua; data-model.md Language.regra inicial), `readPreference`/`writePreference` com a chave e os valores de data-model.md LanguagePreference.chave e LanguagePreference.valor, ambos em `try/catch` (FR-013), e `getInitialLanguage`; testes em `src/i18n/language.test.ts` cobrindo `pt-BR`, `pt-PT`, `PT`, `fr-FR`, idioma ausente, várias línguas com `en` primeiro, valor salvo inválido e `localStorage` que lança erro
- [X] T015 Criar `src/i18n/LanguageProvider.tsx` e `src/i18n/useLanguage.ts` (usa T013 e T014): Context com `lang`, `messages` e `setLang`; `setLang` grava a preferência; efeito que atualiza `document.documentElement.lang` e `document.title`; testes em `src/i18n/LanguageProvider.test.tsx` (troca atualiza `lang` e título; preferência gravada; `useLanguage` fora do provider lança erro claro)
- [X] T016 Criar `src/main.tsx` (importa `global.scss`; calcula `getInitialLanguage()` e aplica `lang` no `<html>` antes de `createRoot().render`) e `src/App.tsx` com `<header>` (banner) vazio e `<main>` com a primeira tela, dentro do `LanguageProvider`; teste em `src/App.test.tsx` (marcos `banner` e `main` presentes; `expectNoAxeViolations`) em src/
- [X] T017 [P] Criar `docs/a11y/roteiro-manual.md`: modelo reutilizável de roteiro com seções teclado (ordem, foco visível, Esc), leitor de tela (NVDA e/ou VoiceOver: pronúncia no idioma, nomes, estado do menu), zoom de 200% em 1280px e 320px de largura, com campos de data, navegador, resultado e observações em docs/a11y/roteiro-manual.md

**Checkpoint**: `npm run test:coverage` passa; o app abre em branco com `lang` e título corretos.

---

## Phase 3: User Story 1 - Entender quem é a Bianca ao chegar (Priority: P1) 🎯 MVP

**Goal**: foto, nome animado, cargo, notebook e bio, com o layout de computador e de celular
do protótipo.

**Independent Test**: em 1280×800 e 375×667, foto, nome e cargo na primeira tela; no
computador também a bio; no celular a bio numa tela própria; 320px sem rolagem lateral;
movimento reduzido sem animação.

- [X] T018 [P] [US1] Copiar `design/imagens/notebook.jpg` para `src/assets/notebook.jpg` e baixar a foto de perfil pública em 280×280 de `https://github.com/biancashiromoto.png?size=280` para `src/assets/foto-perfil.png` (research.md R10); conferir que ambas abrem em src/assets/
- [X] T019 [P] [US1] Criar `src/components/Bio/Bio.tsx` e `Bio.module.scss`: `<section>` com `aria-label` de data-model.md Messages.aboutLabel (sem título visível, como no protótipo), os dois parágrafos de data-model.md Messages.bio, `id="sobre"` e `tabIndex={-1}` para receber foco, traço lateral só acima de 860px; teste em `src/components/Bio/Bio.test.tsx` (textos nos dois idiomas; região com nome "Sobre mim" / "About me"; axe)
- [X] T020 [US1] Criar `src/components/Hero/Hero.tsx` e `Hero.module.scss` (usa T018): foto 140px circular com `alt` de data-model.md Messages.photoAlt, `<h1>` "Bianca Shiromoto" com animação de digitação (1.8s, `steps(16)`, atraso 0.4s, uma vez) e cursor ciano de 5px piscando 1s 4 vezes, ambos desligados com movimento reduzido (FR-004), cargo de data-model.md Messages.role, área `children` para os links (preenchida na US3) e notebook com `alt=""` e `aria-hidden` (FR-006); medidas e tokens do protótipo; teste em `src/components/Hero/Hero.test.tsx` (foto com alt nos dois idiomas, `heading` nível 1, cargo, notebook ignorado pelo leitor de tela; axe)
- [X] T021 [US1] Montar as telas em `src/App.tsx` e `src/App.module.scss` (usa T019, T020): primeira tela com altura mínima `100svh - 3.75rem`; acima de 860px (container query), duas colunas iguais com Hero e Bio e o notebook abaixo; até 860px, Hero com notebook na primeira tela e Bio numa tela própria com `min-height: 100svh`; ordem do DOM = ordem de leitura e notebook reposicionado por `grid-template-areas` (research.md R12); a imagem do notebook não reserva espaço fixo, e se não carregar o layout fecha o espaço (Edge Cases da spec); pontos de quebra de tablet e desktop baixo de `design/Doc-comportamento.dc.html`; atualizar `src/App.test.tsx` (ordem de leitura: nome → cargo → bio)
- [X] T022 [US1] Criar `src/components/NextSectionButton/NextSectionButton.tsx` e `.module.scss`: botão 48×48 com seta laranja (hover/foco ciano), nome de data-model.md Messages.nextToAbout, visível só até 860px (FR-029), que rola até `#sobre` (suave; instantâneo com movimento reduzido) e move o foco para ela; incluir em `src/App.tsx`; teste em `src/components/NextSectionButton/NextSectionButton.test.tsx` (nome nos dois idiomas, `scrollIntoView` com `behavior` certo conforme `matchMedia`, foco vai para a bio)
- [X] T023 [US1] Criar `e2e/layout.spec.ts`: SC-001 (em `desktop`, nome, cargo e bio visíveis sem rolar; em `mobile`, nome e cargo visíveis e bio abaixo da primeira tela), viewport 320×640 sem rolagem horizontal (`scrollWidth <= clientWidth`), e `reducedMotion: 'reduce'` com o nome completo visível sem animação, e com a requisição de `notebook` bloqueada (`page.route` → `abort`) sem espaço vazio no lugar da imagem em e2e/layout.spec.ts

**Checkpoint**: US1 funciona sozinha (em PT ou EN conforme o navegador).

---

## Phase 4: User Story 2 - Ver o site no próprio idioma (Priority: P1)

**Goal**: seletor PT | EN que troca tudo sem recarregar, lembra a escolha e fica preso no
topo depois da primeira tela.

**Independent Test**: navegador em francês → inglês; escolher PT e recarregar → português;
rolar além da primeira tela → seletor preso, sem cobrir foco nem títulos.

- [X] T024 [US2] Criar `src/components/LanguageSwitcher/LanguageSwitcher.tsx` e `.module.scss`: `role="group"` com nome de data-model.md Messages.languageGroupLabel, botões "Português" e "English" com `lang` próprio e nome igual ao texto visível (alterado na implementação, WCAG 2.5.3; antes "PT" / "EN" com nomes "Português (BR)" / "English (EN)"), `aria-pressed` no ativo, estilos de padrão/hover/ativo do protótipo (laranja, 700, sublinhado 2px), alvos de 44px; chama `setLang` (grava data-model.md LanguagePreference.valor); incluir no `<header>` de `src/App.tsx`; teste em `src/components/LanguageSwitcher/LanguageSwitcher.test.tsx` (clicar troca textos do Hero e da Bio, `aria-pressed`, `lang` do documento e título; preferência gravada; com `localStorage` lançando erro a troca funciona; axe)
- [X] T025 [US2] Implementar o seletor preso em `src/components/LanguageSwitcher/LanguageSwitcher.tsx` e `src/App.tsx` (usa T024): `IntersectionObserver` observando um sentinela no fim da primeira tela; quando ela sai da área visível, o `<header>` recebe o estado preso (`position: sticky; top: 0`, 60px, fundo `--color-bg`, divisória inferior `--color-divider`, `z-index` acima do conteúdo) (FR-014, research.md R12); teste no mesmo arquivo de teste disparando o mock de `IntersectionObserver` (classe/atributo de preso liga e desliga)
- [X] T026 [US2] Criar `e2e/language.spec.ts`: locale `fr-FR` → inglês e `lang="en"`; `pt-BR` e `pt-PT` → português; escolher PT com locale `en-US`, recarregar → português; troca sem recarregar e sem mudar `scrollY` (SC-004, medir < 1s); título da aba nos dois idiomas; `localStorage` bloqueado via `addInitScript` → troca funciona sem erro no console; rolar além da primeira tela → seletor visível no topo e o elemento focado com Tab não fica sob ele em e2e/language.spec.ts

**Checkpoint**: US1 + US2 funcionam; o site é bilíngue.

---

## Phase 5: User Story 3 - Chegar aos contatos e ao currículo (Priority: P2)

**Goal**: GitHub e LinkedIn com tooltip e aviso de nova guia; botão CV com menu de PDFs em
PT e EN; mensagem sem JavaScript.

**Independent Test**: com mouse e só teclado, GitHub, LinkedIn e os dois PDFs abrem em nova
guia com o portfólio ainda aberto; tooltips e menu seguem o contrato; sem JavaScript aparece
a mensagem bilíngue.

- [X] T027 [P] [US3] Criar `src/components/icons/GitHubIcon.tsx`, `LinkedInIcon.tsx` e `ExternalLinkIcon.tsx` com os caminhos SVG do Font Awesome Free 6 (`github`, `linkedin`, `arrow-up-right-from-square`), o comentário de atribuição/licença CC BY 4.0 do Font Awesome em cada arquivo, `aria-hidden="true"` e `focusable="false"` (research.md R11) em src/components/icons/
- [X] T028 [P] [US3] Criar `public/cv/bianca-shiromoto-cv-pt.pdf` e `public/cv/bianca-shiromoto-cv-en.pdf` **provisórios** (PDF válido de 1 página com "Currículo provisório — dados fictícios" / "Placeholder resume — made-up data"), conforme data-model.md Resume.arquivo (FR-027) em public/cv/
- [X] T029 [US3] Criar `src/components/Tooltip/Tooltip.tsx`, `useTooltip.ts` e `Tooltip.module.scss` (research.md R7): conteúdo `aria-hidden`, aparece com `pointerenter` só em `(hover: hover)` e com foco só se o elemento casar com `:focus-visible`; continua visível com o ponteiro sobre o tooltip (ponte invisível); Esc esconde até o próximo ponteiro/foco sem mover o foco; ao abrir, mede e desloca horizontalmente para caber na tela com margem de 8px; estilos do protótipo (fundo `--color-surface-chip`, raio 8px, 14px); testes em `src/components/Tooltip/Tooltip.test.tsx` (hover mostra; foco por teclado mostra; clique/toque sem `:focus-visible` não mostra; Esc esconde e foco não muda; volta a aparecer depois; ponteiro sobre o tooltip mantém; deslocamento quando passaria da borda)
- [X] T030 [US3] Criar `src/components/ContactLinks/ContactLinks.tsx` e `.module.scss` (usa T027, T029): links GitHub e LinkedIn com data-model.md ContactLink.id, ContactLink.label, ContactLink.href e ContactLink.nome acessível (FR-017), `target="_blank"`, `rel="noopener noreferrer"`, sem `title`, logotipo de 28px em área de 44px de altura, tooltip conforme data-model.md ContactLink.tooltip, com o `ExternalLinkIcon` (FR-016); teste em `src/components/ContactLinks/ContactLinks.test.tsx` (nomes nos dois idiomas, `href`, `target`, `rel`, ausência de `title`, tooltip ignorado pelo leitor de tela; axe)
- [X] T031 [US3] Criar `src/components/CvMenu/CvMenu.tsx` e `.module.scss` (usa T028, T029; research.md R8): botão "CV ▾" com nome de data-model.md Messages.cvButtonLabel, `aria-expanded`, tooltip de data-model.md Messages.cvTooltip que some com o menu aberto (FR-022); lista com dois links conforme data-model.md Resume.rótulo, Resume.lang/hreflang, Resume.arquivo e Resume.nome acessível, `target="_blank"`, `rel="noopener noreferrer"`, itens de 44px, alinhada à esquerda do botão por padrão e deslocada horizontalmente quando passaria da borda da tela (margem de 8px, mesma lógica de medição do Tooltip); botão sem atributo `title` (FR-020); fecha com Esc (foco volta ao botão), `pointerdown` fora e `focusout` para fora (FR-024); testes em `src/components/CvMenu/CvMenu.test.tsx` (abre com clique, Enter e Espaço; `aria-expanded`; Tab percorre os itens; Esc fecha e foca o botão; clique fora fecha; Tab para fora fecha; clicar no seletor de idioma fecha; nomes nos dois idiomas; deslocamento quando o menu passaria da borda direita; botão sem `title`; axe com menu aberto e fechado)
- [X] T032 [US3] Integrar `ContactLinks` e `CvMenu` na área de links do Hero em `src/App.tsx` (ordem: GitHub → LinkedIn → CV), com gap e quebra de linha do protótipo; atualizar `src/App.test.tsx` com a ordem de Tab do contrato (Português → English → GitHub → LinkedIn → CV → seta) em src/App.tsx
- [X] T033 [US3] Adicionar `<noscript>` em `index.html` com a mensagem curta em PT e EN pedindo para ativar o JavaScript e links para GitHub e LinkedIn, estilizada com CSS inline mínimo legível em fundo escuro (FR-031, research.md R13) em index.html
- [X] T034 [US3] Criar `e2e/links.spec.ts`: GitHub, LinkedIn e os dois itens do menu abrem nova página (`context.waitForEvent('page')`) e a original continua (SC-008, sem depender de rede externa: interceptar `github.com` e `linkedin.com` com `context.route`, que vale também para as guias novas); SC-001: GitHub, LinkedIn e CV visíveis sem rolar nos projetos `desktop` e `mobile`; `GET` dos dois PDFs responde 200 com `application/pdf` (SC-009); menu por teclado e Esc; tooltip com hover e foco, Esc, e no projeto `mobile` o toque não mostra tooltip; em 320×640, tooltip e menu aberto inteiros na tela; com `javaScriptEnabled: false`, mensagem bilíngue e links visíveis em e2e/links.spec.ts

**Checkpoint**: as três histórias funcionam; topo completo.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: verificações finais exigidas pela constituição e pendências bloqueantes.

- [X] T035 [P] Criar `e2e/a11y.spec.ts` com `@axe-core/playwright` (tags WCAG 2.2 A/AA) nos projetos `desktop` e `mobile`, em PT e EN, com o menu do CV fechado e aberto e com o seletor preso; zero violações (SC-010) em e2e/a11y.spec.ts
- [X] T036 Rodar `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run build` (sem erros nem avisos), `npm run test:coverage` (≥ 80% nas quatro métricas) e `npm run test:e2e`; corrigir o que falhar sem baixar limites nem pular ganchos; registrar comandos e resultados em specs/001-topo-idioma/checklists/validacao.md
- [X] T037 Checagem de privacidade (princípio VI): procurar no repositório inteiro, inclusive `design/` (fora só `public/cv/`, revisado em T039), telefones, IPs, URLs de webhook, tokens e IDs; registrar o resultado em specs/001-topo-idioma/checklists/validacao.md
- [X] T038 **[Dona]** Copiar o modelo docs/a11y/roteiro-manual.md para specs/001-topo-idioma/checklists/roteiro-a11y.md e preenchê-lo, incluindo uma passada em Safari ou Firefox: teclado, leitor de tela nos dois idiomas (pronúncia, "nova guia", estado do menu) e zoom de 200% (SC-006, SC-007)
- [X] T039 **[Dona — BLOQUEIA A CONCLUSÃO]** Substituir os PDFs provisórios pelos currículos reais em PT e EN, com os mesmos nomes de arquivo (data-model.md Resume.arquivo), revisados quanto à privacidade (telefone permitido só neles), e rodar de novo `e2e/links.spec.ts` (FR-027); depois, **excluir a pasta antiga de currículos no Google Drive** (o ID dela ficou no histórico do git, decisão de 2026-12-22) em public/cv/

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: sem dependências.
- **Foundational (Phase 2)**: depende do Setup; bloqueia todas as histórias.
- **US1 (Phase 3)**: depende da Fase 2.
- **US2 (Phase 4)**: depende da Fase 2; usa as telas de US1 para o sentinela do seletor preso
  (T025 depende de T021) e os textos do Hero/Bio no teste de troca (T024 depende de T020 e
  T019).
- **US3 (Phase 5)**: depende da Fase 2 e da área de links do Hero (T032 depende de T020); o
  teste "clicar no seletor fecha o menu" de T031 usa T024.
- **Polish (Phase 6)**: depende das histórias. T039 depende só de a dona fornecer os PDFs e
  pode acontecer a qualquer momento depois de T028.

### Within Each Phase

- T001 → T002 → T003; T004, T005, T007 em paralelo depois de T001; T006 depois de T001; T008
  depois de T001.
- T009, T010, T012, T013, T014, T017 em paralelo; T011 depois de T009/T010; T015 depois de
  T013/T014; T016 depois de T011/T015.
- US1: T018 e T019 em paralelo → T020 → T021 → T022 → T023.
- US2: T024 → T025 → T026.
- US3: T027 e T028 em paralelo → T029 → T030 e T031 → T032 → T033 → T034.

### Parallel Opportunities

- Setup: T004, T005, T007.
- Foundational: T009, T010, T012, T013, T014, T017.
- US1: T018, T019.
- US3: T027, T028; depois T030 e T031 (arquivos diferentes, ambos dependem de T029).
- Polish: T035 em paralelo com T037.

---

## Parallel Example: User Story 3

```bash
# Depois da Fase 2:
Task: "Criar ícones SVG em src/components/icons/"          # T027
Task: "Criar PDFs provisórios em public/cv/"                 # T028

# Depois de T029 (Tooltip):
Task: "ContactLinks em src/components/ContactLinks/"         # T030
Task: "CvMenu em src/components/CvMenu/"                     # T031
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Fase 1 (Setup) e Fase 2 (Foundational).
2. Fase 3 (US1): topo com foto, nome, cargo, notebook e bio, no idioma do navegador.
3. **Parar e validar** com T023 e uma olhada manual.

### Incremental Delivery

1. Setup + Foundational → base pronta.
2. US1 → topo visível (MVP).
3. US2 → seletor de idioma, persistência e seletor preso.
4. US3 → contatos, tooltips, menu do CV e `<noscript>`.
5. Polish → axe no navegador, checagens, privacidade, roteiro manual e PDFs reais.

A feature só é concluída (constituição, "Fluxo de trabalho") com T036 a T039 feitos e a
revisão da dona.

---

## Notes

- [P] = arquivos diferentes, sem dependência pendente.
- Cada tarefa de código inclui seus testes; a cobertura de 80% é verificada no `pre-push` e em
  T036.
- Commits pequenos por tarefa ou grupo lógico; ganchos do Husky não podem ser pulados.
- **Pendente para a spec de Projetos**: seta do topo no computador ("Ir para Projetos").
