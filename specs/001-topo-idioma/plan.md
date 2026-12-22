# Implementation Plan: Topo e idioma

**Branch**: `portfolio-v2` | **Date**: 2026-12-22 | **Spec**: [spec.md](./spec.md)

**Status**: Approved

Aprovado por: Bianca em 2026-12-22

**Ajuste pós-análise (2026-12-22)**, mantida a aprovação por decisão da dona: `@types/node`
adicionado às dependências de desenvolvimento (research.md R4) e chave `aboutLabel` no
dicionário (data-model.md Messages) para nomear a região da bio.

## Summary

Criar do zero o projeto do portfólio v2 (Vite + React 19 + TypeScript + SCSS) com a primeira
tela: foto, nome com animação, cargo, links de GitHub e LinkedIn com tooltip, botão CV com menu
de PDFs em PT e EN, imagem do notebook, bio e seletor de idioma PT | EN que detecta o idioma do
navegador, lembra a escolha e fica preso no topo depois da primeira tela. Sem bibliotecas de
UI ou de i18n: dicionário tipado, Context React, CSS nativo (container queries, sticky) e
`IntersectionObserver`. Junto, a base de qualidade da constituição v1.1.0: ESLint, Prettier,
Husky, Vitest com 80% de cobertura, Playwright e axe.

## Technical Context

**Language/Version**: TypeScript 6.0 (não 7: compatibilidade com `typescript-eslint`, ver
[research.md](./research.md) R2); Node 26 LTS

**Primary Dependencies**: React 19.3, Vite 8.4, Sass 1.109 (ver research.md R2), `@fontsource/jetbrains-mono`

**Storage**: `localStorage` (só a preferência de idioma); arquivos estáticos em `public/`

**Testing**: Vitest 5 + jsdom + Testing Library (+ `user-event`) + `axe-core`; Playwright 1.66
+ `@axe-core/playwright`

**Target Platform**: navegadores atuais (Chrome, Edge, Firefox, Safari — duas últimas versões),
desktop e celular; hospedagem estática no GitHub Pages (raiz do domínio, `base: '/'`)

**Project Type**: site estático (SPA de uma página, sem back-end)

**Performance Goals**: troca de idioma em menos de 1s (SC-004); sem metas extras nesta feature

**Constraints**: WCAG 2.2 AA; sem rolagem lateral em 320px; zoom de 200%; movimento reduzido;
nenhum pedido a serviço externo ao carregar a página

**Scale/Scope**: 1 tela (topo + bio), ~10 componentes, 2 idiomas, ~30 textos

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Situação | Como é atendido |
|---|---|---|
| I. Spec antes do código | ✅ | spec aprovada em 2026-12-22; este plano e as tarefas ainda precisam de aprovação antes de `/speckit-implement` |
| II. Stack e dependências | ✅ | stack exata; 5 pacotes fora da lista com justificativa em R4 (`@testing-library/dom`, `@testing-library/user-event`, `@fontsource/jetbrains-mono`, `eslint-config-prettier`, `@types/node`); sem back-end |
| III. Acessibilidade | ✅ | axe nos testes de componente (R3) e no Playwright (R15); roteiro manual em `docs/a11y/roteiro-manual.md`; `lang` e título acompanham o idioma; movimento reduzido |
| IV. Design pelo protótipo | ✅ | tokens reescritos em `src/styles/_tokens.scss` a partir de `design/`; nenhum `.dc.html` copiado; ícones vêm do Font Awesome, não do protótipo (R11) |
| V. Simplicidade | ✅ | sem bibliotecas de i18n, tooltip, posicionamento ou ícones; `axe-core` direto em vez de `vitest-axe` parado; sem `lint-staged` |
| VI. Privacidade | ✅ | foto e fonte servidas pelo próprio site; PDFs provisórios com dados fictícios; telefone só nos PDFs reais; endereço da foto sem identificador numérico (R10) |
| VII. Branch sem deploy | ✅ | nenhuma tarefa cria workflow de deploy; nenhum workflow nesta feature |
| VIII. Projeto do zero | ✅ | nenhuma leitura da `main`; referências: spec e `design/` |

Re-check após a Fase 1 (data model, contrato, quickstart): **sem violações**. Complexity
Tracking não se aplica.

## Project Structure

### Documentation (this feature)

```text
specs/001-topo-idioma/
├── spec.md
├── plan.md               # este arquivo
├── research.md           # Fase 0
├── data-model.md         # Fase 1
├── quickstart.md         # Fase 1
├── contracts/
│   └── ui-contract.md    # Fase 1
├── checklists/
│   └── requirements.md
└── tasks.md              # /speckit-tasks (ainda não criado)
```

### Source Code (repository root)

```text
index.html                    # <noscript> bilíngue (FR-031)
package.json                  # scripts: dev, build, preview, lint, format, format:check,
                              #          typecheck, test, test:coverage, test:e2e
.nvmrc                        # 26
vite.config.ts                # React + config do Vitest (jsdom, cobertura 80%)
playwright.config.ts          # Chromium desktop e celular, webServer = vite preview
eslint.config.js
.prettierignore
.husky/
├── pre-commit                # lint + format:check
└── pre-push                  # typecheck + test:coverage
tsconfig.json

public/
└── cv/
    ├── bianca-shiromoto-cv-pt.pdf   # provisório até FR-027
    └── bianca-shiromoto-cv-en.pdf   # provisório até FR-027

src/
├── main.tsx                  # idioma inicial no <html> antes do render
├── App.tsx                   # banner + main (telas)
├── assets/
│   ├── foto-perfil.png
│   └── notebook.jpg          # copiada de design/imagens
├── i18n/
│   ├── messages.ts           # dicionário pt/en tipado
│   ├── language.ts           # detectar, ler/gravar preferência, código do documento
│   ├── LanguageProvider.tsx  # Context + efeitos em <html lang> e <title>
│   └── useLanguage.ts
├── components/
│   ├── LanguageSwitcher/     # PT | EN + estado preso
│   ├── Hero/                 # foto, nome com animação, cargo, links, notebook
│   ├── Bio/
│   ├── ContactLinks/         # GitHub, LinkedIn
│   ├── CvMenu/               # botão CV + lista de PDFs
│   ├── Tooltip/
│   ├── NextSectionButton/
│   └── icons/                # GitHub, LinkedIn, ExternalLink (SVG, CC BY 4.0)
├── styles/
│   ├── _tokens.scss          # tokens do protótipo como CSS custom properties
│   ├── _fonts.scss
│   └── global.scss           # reset mínimo, telas, scroll-snap, foco, reduced-motion
└── test/
    ├── setup.ts
    └── axe.ts                # helper que falha com violações

e2e/
├── language.spec.ts          # detecção, troca, persistência, lang/title
├── links.spec.ts             # nova guia, PDFs, menu, tooltip
├── layout.spec.ts            # 320px, celular x desktop, seletor preso, sem JS, reduced motion
└── a11y.spec.ts              # axe nos dois idiomas, menu aberto, desktop e celular

docs/
└── a11y/
    └── roteiro-manual.md     # teclado, leitor de tela, zoom 200%
```

Cada componente fica na própria pasta com `Componente.tsx`, `Componente.module.scss` e
`Componente.test.tsx` (CSS Modules nativos do Vite, sem dependência).

**Structure Decision**: projeto único na raiz, porque o site é só front-end estático. Testes
de componente ficam ao lado do código; testes de navegador em `e2e/`.

## Decisões para a revisão da dona

1. **TypeScript 6.0 e ESLint 9**, não as versões mais novas (7 e 10), por compatibilidade
   dos plugins (R2).
2. **`axe-core` direto** em vez do `vitest-axe` pré-aprovado, que está parado (R3).
3. **4 dependências novas** com justificativa (R4). A mais discutível é
   `@fontsource/jetbrains-mono`: a alternativa sem dependência é copiar os arquivos da fonte à
   mão.
4. **Playwright só com Chromium** (desktop e celular). Firefox e WebKit podem entrar depois,
   num CI só de testes (R15).
5. **Sem workflow de CI nesta feature**: os ganchos do Husky cobrem as checagens locais.

## Complexity Tracking

Não se aplica: a Constitution Check não tem violações.
