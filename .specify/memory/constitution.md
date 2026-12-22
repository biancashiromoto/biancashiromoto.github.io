<!--
Sync Impact Report
- Version change: 1.0.0 → 1.1.0 (MINOR: orientação ampliada; nada que era conforme deixa de ser)
- Modified principles:
  VI. Privacidade (INEGOCIÁVEL): exceção explícita para telefone dentro dos PDFs do currículo
- Modified sections:
  Restrições técnicas e fontes de verdade: novas dependências pré-aprovadas (eslint, prettier,
    husky, @vitest/coverage-v8, plugins de ESLint) e subseção "Qualidade de código"
  Fluxo de trabalho e portões de qualidade: lint, formatação, tipos e cobertura de 80% como
    condições para concluir feature
- Added sections: nenhuma
- Removed sections: nenhuma
- Templates (.specify/templates/*): não alterados; leem a constituição em tempo de execução
- Follow-up TODOs:
  - Quando a action de deploy for ajustada (branch development), confirmar o texto do
    princípio VII (emenda PATCH se só o nome da branch mudar).
-->

# Constituição do Portfólio V2 (biancashiromoto.github.io)

## Core Principles

### I. Spec antes do código (INEGOCIÁVEL)

- Nenhuma linha de implementação é escrita sem `spec.md`, `plan.md` e `tasks.md` da feature
  aprovados pela dona do projeto (Bianca).
- A aprovação é explícita na conversa e fica registrada no próprio arquivo com a linha
  `Aprovado por: Bianca em AAAA-MM-DD`. Sem essa linha nos três artefatos,
  `/speckit-implement` MUST NOT ser executado.
- Toda alteração relevante em um artefato aprovado invalida a aprovação dele e exige nova
  revisão.
- O código é gerado pelo agente; a dona revisa e não escreve código manualmente.

**Por quê**: o objetivo do projeto é testar spec-driven development; o portão de revisão
humana é o que dá valor ao experimento.

### II. Stack fixa e dependências justificadas

- Stack: Vite, React 19, TypeScript, SCSS, Vitest e GitHub Pages.
- O site é estático. MUST NOT existir back-end, servidor próprio, banco de dados ou função
  serverless.
- Toda dependência fora da lista de pré-aprovadas (seção "Restrições técnicas") MUST ter,
  no `plan.md`, uma justificativa com: problema resolvido, alternativas avaliadas (incluindo
  "sem dependência"), tamanho/custo e manutenção do pacote.

**Por quê**: menos dependências significa menos manutenção, menos superfície de ataque e
um site estático que o GitHub Pages serve sem configuração extra.

### III. Acessibilidade WCAG 2.2 AA verificável

- Toda feature MUST cumprir WCAG 2.2 nível AA.
- Verificação automática obrigatória: testes de componente com axe (Vitest) e testes no
  navegador com Playwright + axe. Violações de axe fazem o teste falhar.
- Verificação manual obrigatória antes de concluir cada feature: roteiro versionado em
  Markdown cobrindo navegação só por teclado, leitor de tela (NVDA e/ou VoiceOver) e zoom
  de 200%. O roteiro preenchido é anexado à feature.
- O site é bilíngue (PT | EN): o atributo `lang` da página e o título da aba MUST
  acompanhar o idioma ativo.
- `prefers-reduced-motion` MUST desligar as animações.

**Por quê**: ferramentas automáticas pegam só parte dos problemas; o roteiro manual cobre
o resto.

### IV. Design minimalista guiado pelo protótipo V2

- A referência visual e de comportamento é o protótipo V2 em `design/` (ver
  `design/README.md`). Os tokens de cor, tipografia, espaço, raio e medidas estão em
  `design/Doc-fundamentos.dc.html` e `design/Doc-comportamento.dc.html`.
- O protótipo é referência, não código: os arquivos `.dc.html` MUST NOT ser copiados para
  o código-fonte. A implementação reescreve tokens e componentes em SCSS/React.
- Valores visuais MUST vir dos tokens; números soltos só para os casos que o próprio
  protótipo deixa fora da escala (ajustes de 1–2px, medidas de componente).
- Em conflito, a spec aprovada vale mais que o protótipo; o desvio é registrado na spec.

**Por quê**: uma fonte única de tokens mantém o visual consistente e torna a revisão
objetiva.

### V. Simplicidade

- Antes de criar uma solução, o `plan.md` MUST registrar se já existe uma solução pronta
  (recurso nativo do navegador, CSS, React, Vite ou pacote já aprovado).
- Preferir o recurso nativo a uma biblioteca, e o código direto a uma abstração.
  Abstrações, camadas ou configuração "para o futuro" MUST NOT ser criadas sem um uso
  atual na spec.
- Complexidade adicional só entra com justificativa na seção de complexidade do plano.

**Por quê**: é um portfólio estático; overengineering custa revisão e manutenção sem
benefício para quem visita.

### VI. Privacidade (INEGOCIÁVEL)

- Permitido no site: dados públicos da dona (nome, links de GitHub e LinkedIn, e-mail de
  contato).
- Proibido em qualquer lugar (site, repositório, specs, testes, capturas, vídeos, commits):
  telefone, endereços IP, URLs de webhook, IDs internos, tokens, chaves e segredos.
- Única exceção: o telefone da dona é permitido somente dentro dos PDFs do currículo (PT e
  EN) servidos pelo site. MUST NOT aparecer em nenhum outro lugar (páginas, código, specs,
  testes, commits). Os PDFs continuam sem os demais itens proibidos.
- Exemplos, demos, capturas de tela e vídeos MUST usar apenas dados fictícios.
- Toda tarefa que adiciona mídia ou dados de exemplo MUST incluir a verificação desses
  itens.

**Por quê**: o repositório e o site são públicos; o que for publicado não volta atrás.

### VII. Branch sem deploy (INEGOCIÁVEL)

- A branch `portfolio-v2` MUST NOT publicar o site: nenhum workflow pode fazer deploy a
  partir dela, e nenhuma tarefa cria ou altera workflow de deploy sem pedido explícito da
  dona.
- O deploy sai só da branch de publicação configurada pela dona (hoje a principal). A
  mudança de qual branch publica é decisão da dona, feita fora do fluxo das features.
- A v2 só vai ao ar por merge aprovado pela dona na branch de publicação.
- Workflows de CI que só testam (sem publicar) são permitidos na `portfolio-v2`.

**Por quê**: o site atual continua no ar enquanto a v2 é construída.

### VIII. Projeto do zero (INEGOCIÁVEL)

- A v2 é um projeto novo. O agente MUST NOT ler, consultar ou copiar código, histórico ou
  arquivos da branch principal (nem de outras branches antigas).
- As únicas referências são as specs aprovadas e o protótipo V2 em `design/`. O conteúdo
  (textos, imagens) vem do protótipo ou da dona.

**Por quê**: garante que o experimento mede o spec-driven development, não a reutilização
do código antigo.

## Restrições técnicas e fontes de verdade

- **Dependências pré-aprovadas** (não exigem justificativa no plano): as da stack (`vite`,
  `@vitejs/plugin-react`, `react`, `react-dom`, `typescript`, `sass`, `vitest`, os tipos
  `@types/react` e `@types/react-dom`); para testes, `@testing-library/react`, `jsdom`
  (ambiente DOM do Vitest), `vitest-axe` / `axe-core`, `@playwright/test`,
  `@axe-core/playwright` e `@vitest/coverage-v8`; para qualidade de código, `eslint`,
  `prettier`, `husky` e os plugins de ESLint necessários para React, TypeScript e
  acessibilidade em JSX (ex.: `typescript-eslint`, `eslint-plugin-react-hooks`,
  `eslint-plugin-jsx-a11y`). O `plan.md` lista quais plugins entram e por quê.
- **Qualidade de código**:
  - Prettier com a configuração padrão (sem regras customizadas).
  - Husky: o `pre-commit` roda lint e checagem de formatação; o `pre-push` roda checagem de
    tipos e os testes do Vitest com cobertura. Os ganchos MUST NOT ser pulados
    (`--no-verify`) sem pedido explícito da dona.
  - Cobertura mínima de 80% no Vitest (linhas, ramos, funções e instruções). Testes MUST
    verificar comportamento observável; testes que só executam código para subir a
    cobertura, sem verificar resultado, MUST NOT ser escritos.
- **Fontes de verdade, em ordem de prioridade**: esta constituição → spec aprovada da
  feature → protótipo V2 (`design/`).
- **Idiomas**: português e inglês. Primeira visita segue o idioma do navegador (pt →
  português, demais → inglês); a escolha manual fica salva e tem prioridade.
- **Versões** de Node e dos pacotes são definidas no `plan.md` de cada feature, não aqui.

## Fluxo de trabalho e portões de qualidade

1. `/speckit-specify` → (opcional `/speckit-clarify`) → revisão e aprovação da spec.
2. `/speckit-plan` → checagem de conformidade com esta constituição → aprovação do plano.
3. `/speckit-tasks` → (recomendado `/speckit-analyze`) → aprovação das tarefas.
4. `/speckit-implement` só com as três aprovações registradas (princípio I).

Uma feature só é considerada concluída quando:

- cada tarefa entrega código com testes (escrever testes antes não é obrigatório);
- `vitest` e Playwright passam, incluindo as verificações de axe;
- a cobertura do Vitest é de pelo menos 80%;
- lint, checagem de formatação e checagem de tipos terminam sem erros;
- o build estático do Vite termina sem erro e sem aviso de tipo do TypeScript;
- o roteiro manual de acessibilidade está preenchido;
- a checagem de privacidade (princípio VI) foi feita;
- a dona revisou o resultado.

## Governance

- Esta constituição vale mais que qualquer outra prática ou instrução de spec/plano. Um
  plano que viole um princípio MUST ser corrigido ou registrar a exceção justificada; os
  princípios INEGOCIÁVEIS (I, VI, VII, VIII) não admitem exceção.
- Emendas só com aprovação explícita da dona, via `/speckit-constitution`, registrando o
  Sync Impact Report.
- Versionamento semântico: MAJOR para remover ou redefinir princípio; MINOR para novo
  princípio ou seção, ou orientação ampliada; PATCH para ajuste de redação ou de nomes
  (por exemplo, da branch de publicação).
- Cada `plan.md` MUST incluir a checagem de conformidade com todos os princípios; o
  `/speckit-analyze` trata violação desta constituição como problema crítico.

**Version**: 1.1.0 | **Ratified**: 2026-12-22 | **Last Amended**: 2026-12-22
