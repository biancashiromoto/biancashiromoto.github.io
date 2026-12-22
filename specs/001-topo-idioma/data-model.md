# Data Model: Topo e idioma

**Feature**: [spec.md](./spec.md) | **Date**: 2026-12-22

Não há back-end nem banco. Os "dados" são textos estáticos, uma preferência guardada no
navegador e arquivos servidos pelo site.

## Language

- Valores: `pt` | `en`.
- Código para o documento (`<html lang>` e atributos `lang`): `pt` → `pt-BR`, `en` → `en`.
- Regra inicial (FR-008): preferência salva válida → ela; senão, primeira língua do navegador
  começa com `pt` → `pt`; senão → `en`.

## LanguagePreference (guardada no navegador)

| Campo | Tipo | Regra |
|---|---|---|
| chave | `"lang"` | fixa |
| valor | `"pt"` \| `"en"` | qualquer outro valor é ignorado (Edge Cases) |

- Ciclo de vida: ausente → gravada na primeira escolha manual → sobrescrita a cada escolha.
- Falha ao ler ou gravar: ignorada em silêncio; o idioma vale só na visita atual (FR-013).

## Messages (dicionário por idioma)

Mesmas chaves nos dois idiomas, garantidas pelo tipo. Textos de conteúdo vêm do protótipo
(`design/`); os novos foram definidos na spec.

| Chave | pt | en |
|---|---|---|
| `documentTitle` | Bianca Shiromoto · Desenvolvedora Front-end | Bianca Shiromoto · Front-end Developer |
| `role` | Desenvolvedora Front-end | Front-end Developer |
| `bio` | 2 parágrafos do protótipo | 2 parágrafos do protótipo |
| `photoAlt` | Foto de Bianca Shiromoto | Photo of Bianca Shiromoto |
| `languageGroupLabel` | Idioma | Language |
| `newTabSuffix` | (abre em nova guia) | (opens in a new tab) |
| `cvButtonLabel` | CV (currículo) | CV (resume) |
| `cvTooltip` | Currículo | Resume |
| `nextToAbout` | Ir para Sobre mim | Go to About me |
| `aboutLabel` | Sobre mim | About me |

Textos fixos, iguais nos dois idiomas: nome ("Bianca Shiromoto"), "GitHub", "LinkedIn", "CV",
"PT", "EN", e os rótulos das opções do seletor ("Português (BR)", "English (EN)") e do menu ("Português (BR)", "English"), sempre no
próprio idioma.

## ContactLink

| Campo | Valor |
|---|---|
| `id` | `github` \| `linkedin` |
| `label` | "GitHub" \| "LinkedIn" |
| `href` | URLs do protótipo |
| nome acessível | `` `${label} ${newTabSuffix}` `` |
| tooltip | `label` + ícone de nova guia |

## Resume (currículo)

| Campo | pt | en |
|---|---|---|
| rótulo | Português (BR) | English |
| `lang`/`hreflang` | `pt-BR` | `en` |
| arquivo | `/cv/bianca-shiromoto-cv-pt.pdf` | `/cv/bianca-shiromoto-cv-en.pdf` |
| nome acessível | `Português ${newTabSuffix}` | `English ${newTabSuffix}` |

O aviso de nova guia segue o idioma ativo da página; o rótulo, o idioma do arquivo.

Estado do menu: `fechado` → (ativar botão) → `aberto` → (ativar botão, Esc, clique fora, foco
sai) → `fechado`. Esc também devolve o foco ao botão.

## Estados de interface

| Estado | Valores | Transições |
|---|---|---|
| Tooltip (por elemento) | oculto, visível, dispensado | ponteiro/foco visível → visível; Esc → dispensado; saída do ponteiro e do foco → oculto; novo ponteiro/foco → visível |
| Seletor de idioma | rolando, preso | fim da primeira tela sai da área visível → preso; volta → rolando |
| Animação do nome | rodando, concluída, desligada | movimento reduzido → desligada desde o início |
