# UI Contract: Topo e idioma

**Feature**: [spec.md](../spec.md) | **Date**: 2026-12-22

Contrato do que a página expõe a pessoas e tecnologias assistivas. Os testes (Vitest e
Playwright) localizam elementos por papel e nome acessível descritos aqui, não por classes.
Textos entre `pt / en`.

## Documento

| Item | Contrato |
|---|---|
| `<html lang>` | `pt-BR` / `en`, sempre igual ao idioma ativo |
| `<title>` | "Bianca Shiromoto · Desenvolvedora Front-end" / "Bianca Shiromoto · Front-end Developer" |
| Marcos | `banner` (seletor de idioma) e `main` (telas) |
| Sem JavaScript | `<noscript>` com mensagem em PT e EN e links "GitHub" e "LinkedIn" |

## Seletor de idioma

| Elemento | Papel | Nome acessível | Estado |
|---|---|---|---|
| grupo | `group` | "Idioma" / "Language" | — |
| Português | `button` | "Português", igual ao texto visível (com `lang="pt-BR"`) | `aria-pressed` = ativo |
| English | `button` | "English", igual ao texto visível (com `lang="en"`) | `aria-pressed` = ativo |

Fica preso no topo depois da primeira tela; `scroll-padding-top` de 3.75rem.

## Topo

| Elemento | Papel | Nome acessível / conteúdo |
|---|---|---|
| foto | `img` | "Foto de Bianca Shiromoto" / "Photo of Bianca Shiromoto" |
| nome | `heading` nível 1 | "Bianca Shiromoto" |
| cargo | texto | "Desenvolvedora Front-end" / "Front-end Developer" |
| GitHub | `link` | "GitHub (abre em nova guia)" / "GitHub (opens in a new tab)"; `target="_blank"`, `rel="noopener noreferrer"` |
| LinkedIn | `link` | "LinkedIn (abre em nova guia)" / "LinkedIn (opens in a new tab)"; idem |
| botão CV | `button` | "CV (currículo)" / "CV (resume)"; `aria-expanded` `true`/`false` |
| menu do CV | `list` com 2 `link` | "Português (BR) (abre em nova guia)" / "Português (BR) (opens in a new tab)" e "English (…)"; `lang` e `hreflang` próprios; `target="_blank"`, `rel="noopener noreferrer"` |
| notebook | nenhum (decorativo) | ignorado pelo leitor de tela |
| bio | `region` | "Sobre mim" / "About me" (data-model.md Messages.aboutLabel); 2 parágrafos; recebe foco programático pela seta |
| seta (até 860px) | `button` | "Ir para Sobre mim" / "Go to About me" |

Tooltips são `aria-hidden` e nenhum desses elementos tem atributo `title`.

## Teclado

| Tecla | Onde | Efeito |
|---|---|---|
| Tab / Shift+Tab | página | ordem: Português → English → GitHub → LinkedIn → CV → (itens do menu, se aberto) → seta |
| Enter / Espaço | botões | ativa (PT, EN, CV, seta) |
| Enter | links | abre o destino em nova guia |
| Esc | tooltip visível | esconde o tooltip; foco não muda |
| Esc | menu do CV aberto | fecha o menu; foco vai para o botão CV |

## Persistência

`localStorage["lang"]` ∈ {`pt`, `en`}; ver [data-model.md](../data-model.md).

## Arquivos públicos

| Caminho | Conteúdo |
|---|---|
| `/cv/bianca-shiromoto-cv-pt.pdf` | currículo em português |
| `/cv/bianca-shiromoto-cv-en.pdf` | currículo em inglês |
