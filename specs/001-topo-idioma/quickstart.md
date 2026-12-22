# Quickstart: Topo e idioma

**Feature**: [spec.md](./spec.md) | **Date**: 2026-12-22

Guia para rodar e validar a feature. Detalhes de interface em
[contracts/ui-contract.md](./contracts/ui-contract.md).

## Pré-requisitos

- Node 26 e npm 11 (`node -v`, `npm -v`).
- Navegadores do Playwright: `npx playwright install chromium` (uma vez).

## Rodar

```bash
npm install          # também instala os ganchos do Husky
npm run dev          # servidor local
npm run build        # build estático em dist/
npm run preview      # serve o build
```

## Checagens obrigatórias (constituição)

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test:coverage   # Vitest, mínimo de 80% em linhas, ramos, funções e instruções
npm run test:e2e        # Playwright (desktop e celular), inclui axe
```

Todas devem terminar sem erro. O `pre-commit` roda lint e formatação; o `pre-push`, tipos e
testes com cobertura.

## Cenários de validação (critérios "pronto quando")

| # | Cenário | Como validar | Esperado |
|---|---|---|---|
| 1 | Navegador em francês | e2e com locale `fr-FR` | textos em inglês, `lang="en"` |
| 2 | Escolha persiste | e2e: clicar PT, recarregar | continua em português |
| 3 | Só teclado | e2e + roteiro manual | ordem do contrato, foco visível em todos |
| 4 | Leitor de tela | roteiro manual | pronúncia no idioma escolhido; "nova guia" anunciado |
| 5 | 320px | e2e com viewport 320×640 | `scrollWidth <= clientWidth`, tooltip e menu visíveis por inteiro |
| 6 | Nova guia | e2e: GitHub, LinkedIn e os 2 itens do CV | nova página aberta; a original continua |
| 7 | PDFs | e2e: requisição aos 2 caminhos | 200 e `application/pdf` |
| 8 | Sem JavaScript | e2e com `javaScriptEnabled: false` | mensagem bilíngue e links |
| 9 | Movimento reduzido | e2e com `reducedMotion: 'reduce'` | nome completo, sem animação |
| 10 | Acessibilidade automática | e2e com axe: PT, EN, menu aberto, desktop e celular | zero violações |

## Roteiro manual de acessibilidade

Preencher `docs/a11y/roteiro-manual.md` (criado nesta feature) antes de concluir:
navegação só por teclado, NVDA (Windows) e/ou VoiceOver, e zoom de 200% em 1280px.

## Antes de concluir a feature

- [ ] PDFs reais (PT e EN) no lugar dos provisórios, revisados pela dona (FR-027).
- [ ] Roteiro manual preenchido.
- [ ] Checagem de privacidade (princípio VI): nada proibido fora dos PDFs.
