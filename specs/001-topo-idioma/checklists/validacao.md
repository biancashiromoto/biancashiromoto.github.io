# Validação: Topo e idioma

**Feature**: [spec.md](../spec.md) | **Tarefas**: T036 e T037 de [tasks.md](../tasks.md)

## T036: verificações automáticas

Rodada em 2026-12-22, na branch `portfolio-v2`, com Node 26.

| Comando | Resultado |
|---|---|
| `npm run lint` | ok, sem erros |
| `npm run format:check` | ok |
| `npm run typecheck` | ok |
| `npm run build` | ok, sem avisos |
| `npm run test:coverage` | 76 testes passando; instruções 97,7%, ramos 94,8%, funções 100%, linhas 99,36% (mínimo 80%) |
| `npm run test:e2e` | 52 passando, 6 pulados de propósito, 0 falhas (com os PDFs reais do currículo) |

Os 6 pulados são testes que só valem em um dos projetos: hover só no computador; toque, segunda
tela e seletor preso só no celular.

### Resolvido: `label-content-name-mismatch` (WCAG 2.5.3, nível A)

Na primeira rodada, 10 testes falharam, todos pela mesma regra do axe, nos botões do seletor
de idioma: o texto visível era "PT" / "EN", e o nome acessível ("Português (BR)" /
"English (EN)", FR-011) não continha esse texto fora dos parênteses (o axe ignora o que está entre parênteses). Sondagem no Chromium:

| Texto visível | Nome acessível | axe |
|---|---|---|
| PT | Português (BR) | falha |
| EN | English (EN) | falha |
| PT | Português (BR) (PT) | falha |
| PT | PT, Português (BR) | ok |
| EN | EN, English | ok |
| EN | English, EN | ok |

"Português (BR)" com "PT" e "English" com "EN" também falham. O axe do Vitest não pega esse
caso porque o jsdom não calcula layout.

Decisão da dona (2026-12-22): o seletor mostra "Português" e "English" por extenso, e o nome
anunciado é o próprio texto. Spec (FR-011), contrato e data-model atualizados. Na segunda
rodada, todos os testes do axe passaram.

## T037: checagem de privacidade (princípio VI)

Rodada em 2026-12-22 no repositório inteiro, inclusive `design/`, `.claude/` e `.specify/`.
Fora da busca: `node_modules`, `.git`, `dist`, `coverage`, relatórios de teste e `public/cv/`
(revisado na T039).

| Procura | Resultado |
|---|---|
| Telefones | nenhum |
| Endereços IP | só `127.0.0.1` (endereço local) no texto da skill `split-commits`; não é dado privado |
| URLs de webhook, tokens, chaves e segredos | nenhum (só as palavras "token" e "secret" em textos de documentação) |
| IDs (Google Drive, `/_blob/`) | nenhum no diretório de trabalho; o ID antigo do Drive continua no histórico do git (decisão de 2026-12-22, ver T039) |
| E-mail | o e-mail da dona aparece no rodapé do protótipo em `design/`; o princípio VI não proíbe e-mail e o protótipo o prevê no rodapé |

Resultado: nenhuma violação no diretório de trabalho.
