# Feature Specification: Topo e idioma

**Feature Branch**: `portfolio-v2` (as features não usam branches próprias)

**Created**: 2026-12-22

**Status**: Approved

Aprovado por: Bianca em 2026-12-22

**Input**: User description: "Spec 001: Topo e idioma — quem chega ao site entende em poucos
segundos quem eu sou e encontra meus contatos, em português ou inglês." (texto completo na
conversa de 2026-12-22, com os ajustes posteriores: menu do CV com PDFs em PT e EN, tooltips
e seletor de idioma fixo conforme o protótipo atualizado; itens 10–14, de ferramentas de
qualidade, tratados em FR-030)

## Clarifications

### Session 2026-12-22

- Q: Ao escolher "Português" ou "English" no menu do CV, o PDF deve abrir na mesma guia ou em
  uma nova guia? → A: Nova guia, com "(abre em nova guia)" no nome acessível de cada item.
- Q: O que quem visita deve ver se o JavaScript estiver desligado ou não carregar? → A: Uma
  mensagem curta em PT e EN pedindo para ativar o JavaScript, com links de GitHub e LinkedIn.
- Q: Com o menu do CV aberto, trocar o idioma fecha o menu ou o mantém aberto? → A: Fecha,
  como em qualquer clique fora dele ou saída com Tab.
- Q: Qual o nome anunciado das opções do seletor de idioma (análise, 2026-12-22)? → A:
  "Português (BR)" e "English (EN)"; o texto visível continua "PT" e "EN". No menu do CV, a
  opção em português também é "Português (BR)". **Substituída na implementação (abaixo).**
- Q: Os nomes "Português (BR)" / "English (EN)" com o texto visível "PT" / "EN" falham na
  WCAG 2.5.3 (o nome acessível precisa conter o texto visível); o que usar (implementação,
  2026-12-22)? → A: o seletor mostra "Português" e "English" por extenso, e o nome
  anunciado é o próprio texto. O menu do CV continua com "Português (BR)" e "English".
- Q: Qual deve ser o texto alternativo da foto de perfil? → A: "Foto de Bianca Shiromoto" /
  "Photo of Bianca Shiromoto".

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Entender quem é a Bianca ao chegar (Priority: P1)

Uma pessoa recrutadora abre o site e, sem rolar nem clicar, vê a foto, o nome, o cargo e,
no computador, a bio curta. Em poucos segundos entende quem é a dona do portfólio.

**Why this priority**: é o objetivo central da página; sem isso nada mais tem valor.

**Independent Test**: abrir o site em 1280×800 e em 375×667 e conferir que foto, nome e
cargo aparecem na primeira tela; no computador, a bio também.

**Acceptance Scenarios**:

1. **Given** uma tela de computador (mais larga que 860px), **When** o site abre, **Then**
   foto, nome, cargo, links, bio e imagem do notebook aparecem juntos na primeira tela.
2. **Given** uma tela de celular (até 860px), **When** o site abre, **Then** a primeira tela
   mostra foto, nome, cargo, links e imagem do notebook, e a bio aparece em uma tela própria
   logo abaixo.
3. **Given** a preferência "reduzir movimento" ativa, **When** o site abre, **Then** o nome
   aparece completo, sem animação de digitação nem cursor piscando.
4. **Given** uma tela de 320px de largura, **When** o site abre, **Then** não há rolagem
   lateral e todo o conteúdo do topo continua legível.

---

### User Story 2 - Ver o site no próprio idioma (Priority: P1)

A pessoa vê o site em português se o navegador estiver em português, e em inglês nos
demais casos. Pode trocar o idioma a qualquer momento, de qualquer ponto da página, e a
escolha é lembrada.

**Why this priority**: o público inclui recrutadores do Brasil e de fora; o idioma errado
impede a leitura.

**Independent Test**: abrir o site com o navegador em francês (deve abrir em inglês),
escolher PT, recarregar (deve continuar em português).

**Acceptance Scenarios**:

1. **Given** primeira visita com navegador em português (qualquer variante), **When** o site
   abre, **Then** todos os textos estão em português.
2. **Given** primeira visita com navegador em francês, **When** o site abre, **Then** todos
   os textos estão em inglês.
3. **Given** o site em inglês, **When** a pessoa escolhe PT, **Then** todos os textos
   (inclusive nomes acessíveis, tooltips e título da aba) mudam para português sem recarregar
   a página e sem perder a posição de rolagem.
4. **Given** a pessoa escolheu PT, **When** recarrega ou volta outro dia no mesmo navegador,
   **Then** o site abre em português, mesmo com o navegador em outro idioma.
5. **Given** um leitor de tela ativo, **When** o idioma é trocado, **Then** o leitor passa a
   pronunciar os textos no idioma escolhido.
6. **Given** a pessoa rolou para além da primeira seção, **When** olha para o topo da tela,
   **Then** o seletor PT | EN continua visível, preso no topo, sem cobrir o elemento em foco
   nem títulos.

---

### User Story 3 - Chegar aos contatos e ao currículo (Priority: P2)

A pessoa encontra os links para GitHub e LinkedIn, sabe que eles abrem em uma nova guia, e
abre o currículo no idioma que preferir por um menu no botão "CV".

**Why this priority**: é a ação que gera contato; depende do topo (US1) existir.

**Independent Test**: com mouse e só com teclado, abrir GitHub e LinkedIn (nova guia) e
abrir os dois currículos pelo menu do CV.

**Acceptance Scenarios**:

1. **Given** o topo visível, **When** a pessoa ativa GitHub ou LinkedIn, **Then** o destino
   abre em uma nova guia e o portfólio continua aberto na guia original.
2. **Given** o mouse sobre GitHub ou LinkedIn, ou o foco do teclado neles, **When** isso
   acontece, **Then** aparece um tooltip com o nome do link e o ícone de nova guia.
3. **Given** o mouse sobre o botão CV, ou o foco nele, com o menu fechado, **When** isso
   acontece, **Then** aparece o tooltip "Currículo" / "Resume", sem ícone de nova guia.
4. **Given** um tooltip visível, **When** a pessoa aperta Esc, **Then** o tooltip fecha e o
   foco continua no mesmo elemento.
5. **Given** um tooltip aberto pelo mouse, **When** o mouse passa do link para o tooltip,
   **Then** o tooltip continua visível.
6. **Given** um leitor de tela, **When** o foco chega a GitHub ou LinkedIn, **Then** o leitor
   anuncia o nome e que abre em nova guia; no botão CV, anuncia "CV (currículo)" /
   "CV (resume)" e se o menu está aberto ou fechado.
7. **Given** o botão CV, **When** a pessoa o ativa (clique, Enter ou Espaço), **Then** abre
   uma lista com "Português (BR)" e "English", o tooltip some e o botão indica que está aberto.
8. **Given** o menu do CV aberto, **When** a pessoa aperta Esc, **Then** o menu fecha e o
   foco volta ao botão CV.
9. **Given** o menu do CV aberto, **When** a pessoa clica fora dele ou sai dele com Tab,
   **Then** o menu fecha.
10. **Given** o menu do CV aberto, **When** a pessoa escolhe "Português (BR)" ou "English",
    **Then** o currículo em PDF naquele idioma abre em uma nova guia para visualização (e pode
    ser baixado pelo leitor de PDF do navegador), e o portfólio continua aberto na guia
    original.
11. **Given** um celular (sem mouse), **When** a pessoa vê os links, **Then** reconhece cada
    um sem tooltip: logotipos de GitHub e LinkedIn e texto "CV ▾".

---

### Edge Cases

- **Navegador sem idioma informado ou com idioma desconhecido**: o site abre em inglês.
- **Navegador com várias línguas** (ex.: inglês primeiro, português depois): vale só a
  primeira língua preferida.
- **Armazenamento bloqueado** (navegação privada restrita, cookies bloqueados): a troca de
  idioma funciona na visita atual; só não é lembrada depois. Nenhum erro aparece.
- **Escolha salva com valor inválido**: é ignorada e vale a regra da primeira visita.
- **Zoom de 200%** e texto ampliado: nada é cortado nem se sobrepõe; tooltips e o menu do CV
  cabem na tela; o seletor fixo não ocupa uma parte desproporcional da tela.
- **Tooltip ou menu perto da borda da tela** (ex.: 320px): reposiciona para continuar
  inteiro visível.
- **Toque em tela touch**: tocar no link abre o destino direto; o tooltip não aparece.
- **Menu do CV e troca de idioma**: com o menu aberto, usar o seletor PT | EN fecha o menu
  (FR-024) e troca os textos normalmente.
- **JavaScript desligado ou que não carrega**: aparece uma mensagem curta em PT e EN pedindo
  para ativar o JavaScript, com links de GitHub e LinkedIn (FR-031); não há página em branco.
- **Imagem que não carrega**: o texto alternativo da foto aparece; o notebook é decorativo e
  some sem deixar buraco no layout.

## Requirements *(mandatory)*

### Functional Requirements

**Conteúdo e layout**

- **FR-001**: O topo MUST mostrar foto, nome ("Bianca Shiromoto"), cargo, links para GitHub e
  LinkedIn, botão CV, imagem do notebook e o seletor de idioma, com os textos do protótipo em
  `design/` (cargo e bio em PT e EN).
- **FR-002**: Acima de 860px de largura, a bio MUST aparecer junto do topo na primeira tela;
  até 860px, a bio MUST ocupar uma tela própria logo depois do topo.
- **FR-003**: O visual (cores, tipografia, espaços, medidas, estados de hover/foco/ativo e
  pontos de quebra) MUST seguir os tokens e regras do protótipo V2.
- **FR-004**: O nome MUST ter a animação de digitação e o cursor do protótipo, uma única vez,
  e ambos MUST ser desligados quando a pessoa prefere movimento reduzido.
- **FR-005**: Em 320px de largura MUST NOT haver rolagem horizontal.
- **FR-006**: A foto MUST ter o texto alternativo "Foto de Bianca Shiromoto" / "Photo of
  Bianca Shiromoto", conforme o idioma ativo. A imagem do notebook é
  decorativa e MUST ser ignorada pelo leitor de tela.
- **FR-007**: A foto MUST ser a foto de perfil do GitHub da dona (endereço informado por ela
  em 2026-12-22), exibida no círculo de 140px do protótipo. A foto MUST aparecer mesmo que o
  GitHub esteja fora do ar ou bloqueado na rede de quem visita.

**Idioma**

- **FR-008**: Na primeira visita, se a língua preferida do navegador for português (qualquer
  variante), o site MUST abrir em português; em qualquer outro caso, em inglês.
- **FR-009**: O seletor PT | EN MUST trocar todos os textos da página, incluindo nomes
  acessíveis, tooltips, texto alternativo e título da aba, sem recarregar a página.
- **FR-010**: O idioma da página informado ao navegador e às tecnologias assistivas MUST
  mudar junto com a troca, para que o leitor de tela pronuncie no idioma certo.
- **FR-011**: O seletor MUST indicar visual e programaticamente qual idioma está ativo, e
  cada opção MUST aparecer e ser anunciada no próprio idioma ("Português", "English"),
  com o nome anunciado igual ao texto visível.
- **FR-012**: A escolha manual MUST ser lembrada no mesmo navegador e ter prioridade sobre o
  idioma do navegador nas visitas seguintes.
- **FR-013**: Se não for possível lembrar a escolha, a troca MUST continuar funcionando na
  visita atual, sem mensagem de erro.
- **FR-014**: O seletor MUST rolar com a página na primeira seção e, depois dela, ficar preso
  no topo da tela (60px de altura, fundo da página e divisória inferior, como no protótipo).
  Quando preso, MUST NOT cobrir o elemento em foco nem os títulos das seções ao navegar.

**GitHub e LinkedIn**

- **FR-015**: GitHub e LinkedIn MUST abrir em nova guia, sem dar à página de destino acesso à
  guia do portfólio.
- **FR-016**: Cada um MUST ter um tooltip com o nome do link e o ícone de nova guia (sem
  texto de aviso visível no tooltip).
- **FR-017**: O nome anunciado pelo leitor de tela MUST ser "GitHub (abre em nova guia)" /
  "GitHub (opens in a new tab)" e o equivalente para LinkedIn. O tooltip MUST ser ignorado
  pelo leitor de tela, para não repetir o nome.
- **FR-018**: Os links MUST ser reconhecíveis sem tooltip, pelos logotipos de GitHub e
  LinkedIn.

**Tooltips (GitHub, LinkedIn e CV)**

- **FR-019**: O tooltip MUST aparecer com o mouse sobre o elemento e com o foco do teclado;
  MUST fechar com Esc sem mover o foco; MUST continuar visível enquanto o mouse estiver sobre
  o elemento ou sobre o próprio tooltip; e MUST NOT aparecer nem bloquear o toque em telas
  touch.
- **FR-020**: MUST NOT haver dica nativa do navegador nesses elementos (sem duas dicas
  sobrepostas).

**Menu do CV**

- **FR-021**: O botão CV MUST mostrar o texto "CV" com um indicador de menu (▾), ter o nome
  acessível "CV (currículo)" / "CV (resume)" e indicar se o menu está aberto ou fechado.
- **FR-022**: O botão CV MUST ter o tooltip "Currículo" / "Resume", que MUST sumir enquanto
  o menu estiver aberto.
- **FR-023**: Ativar o botão (clique, Enter ou Espaço) MUST abrir e fechar uma lista com dois
  links, "Português (BR)" e "English", cada um marcado com o próprio idioma e o idioma do
  arquivo de destino. A lista é navegada com Tab, como links comuns (não é um menu de
  aplicativo com setas).
- **FR-024**: O menu MUST fechar com Esc (devolvendo o foco ao botão CV), com clique fora
  dele (inclusive no seletor de idioma) ou quando o foco sai dele com Tab.
- **FR-025**: Cada opção MUST abrir o currículo em PDF no idioma correspondente em uma nova
  guia, para visualização, servido pelo próprio site, sem login nem serviço externo e sem dar
  à nova guia acesso à guia do portfólio. O nome anunciado pelo leitor de tela MUST incluir o
  aviso: "Português (BR) (abre em nova guia)" / "English (opens in a new tab)", com o aviso no
  idioma ativo da página e o nome da opção no próprio idioma.
- **FR-026**: Cada item do menu MUST ter no mínimo 44px de altura e o menu MUST ficar
  alinhado à esquerda do botão, como no protótipo.
- **FR-027**: A feature MUST NOT ser considerada concluída sem os dois PDFs reais (PT e EN)
  no site, fornecidos e revisados pela dona. Até lá, a implementação pode usar arquivos
  provisórios com dados fictícios, que MUST NOT ir para a branch de publicação.

**Teclado e foco**

- **FR-028**: Todos os links e botões do topo MUST funcionar só com teclado, em ordem lógica
  (seletor de idioma → GitHub → LinkedIn → CV e seu menu → próxima tela), com o foco visível
  do protótipo (contorno ciano de 2px, afastado 3px). Alvos de toque MUST ter no mínimo
  44px de altura.
- **FR-029**: Até 860px, o topo MUST ter o botão de próxima seção do protótipo, que leva à
  tela da bio e é anunciado como "Ir para Sobre mim" / "Go to About me". Acima de 860px, o
  botão MUST NOT aparecer nesta entrega, porque o destino (Projetos) ainda não existe.
  **Pendente para a spec de Projetos**: incluir a seta do topo no computador ("Ir para
  Projetos").

**Qualidade e ferramentas**

- **FR-030**: Lint, formatação, checagem de tipos, ganchos de commit/push e cobertura mínima
  seguem a constituição (emenda v1.1.0, a partir dos itens 10–14 do pedido original); esta
  spec não repete essas regras.

**Sem JavaScript**

- **FR-031**: Se o JavaScript estiver desligado ou não carregar, a página MUST mostrar uma
  mensagem curta, nos dois idiomas, pedindo para ativá-lo, com links funcionais para GitHub e
  LinkedIn. Nesse caso não há troca de idioma, tooltips nem menu do CV.

### Key Entities

- **Preferência de idioma**: o idioma escolhido manualmente (PT ou EN), guardado no navegador
  da pessoa; ausente até a primeira escolha.
- **Link de contato**: nome (PT/EN), destino, logotipo e nome acessível com aviso de nova
  guia (PT/EN).
- **Currículo**: dois arquivos PDF, um em português e um em inglês, com rótulo no próprio
  idioma ("Português (BR)", "English").
- **Conteúdo do topo**: nome, cargo (PT/EN), bio (PT/EN, dois parágrafos), foto com texto
  alternativo ("Foto de Bianca Shiromoto" / "Photo of Bianca Shiromoto") e imagem decorativa do notebook.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em 1280×800, nome, cargo, bio, GitHub, LinkedIn e CV estão visíveis na primeira
  tela, sem rolar; em 375×667, nome, cargo, GitHub, LinkedIn e CV estão visíveis sem rolar.
- **SC-002**: Em 100% das visitas novas com navegador em francês, o site abre em inglês; com
  `pt-BR` ou `pt-PT`, em português.
- **SC-003**: Depois de escolher PT e recarregar, o site continua em português em 100% das
  tentativas no mesmo navegador.
- **SC-004**: A troca de idioma atualiza todos os textos visíveis e anunciados em menos de
  1 segundo, sem recarregar e sem mudar a rolagem.
- **SC-005**: O seletor de idioma, GitHub, LinkedIn, o botão CV e os dois itens do menu são
  ativados só com teclado, com foco visível em cada passo, na ordem definida.
- **SC-006**: O roteiro manual com leitor de tela confirma pronúncia no idioma escolhido,
  anúncio de "nova guia" em GitHub, LinkedIn e nos itens do menu do CV, e do estado aberto/fechado do menu do CV, nos
  dois idiomas.
- **SC-007**: Em 320px de largura e com zoom de 200% em 1280px, não há rolagem lateral nem
  conteúdo cortado, incluindo tooltips e o menu aberto.
- **SC-008**: GitHub, LinkedIn e os dois itens do menu do CV abrem em nova guia e o portfólio
  continua aberto em 100% dos testes.
- **SC-009**: Em uma janela anônima, as duas opções do menu do CV abrem o PDF certo (PT e EN)
  em 100% dos testes.
- **SC-010**: Zero violações nas verificações automáticas de acessibilidade do topo, nos dois
  idiomas, com o menu do CV aberto e fechado, nas larguras de celular e computador.

## Assumptions

- **Textos e links**: nome, cargo, bio, URLs de GitHub e LinkedIn, textos de tooltip e do
  menu vêm do protótipo atualizado em `design/` (exportado em 2026-12-22, 16:57).
- **Abertura do PDF**: o protótipo não marca nova guia nos itens do menu; a spec define nova
  guia (Clarifications, 2026-12-22). O tooltip do botão CV continua sem o ícone de nova guia,
  porque o botão só abre o menu.
- **Telefone nos PDFs**: a dona decidiu manter o telefone nos currículos, permitido pela
  exceção do princípio VI (constituição v1.1.0); fora dos PDFs, a proibição continua.
- **Endereços dos PDFs**: a cópia do protótipo em `design/` já aponta os itens do menu para
  os PDFs no próprio site (FR-025), no lugar da antiga pasta do Drive.
- **Foto**: por causa do FR-007, a foto é uma cópia guardada no próprio site, e não carregada
  do GitHub a cada visita. Isso também evita enviar o IP de quem visita ao GitHub e deixa o
  identificador numérico da conta fora do código. Se a dona trocar a foto no GitHub, a cópia
  do site é atualizada à mão.
- **Título da aba**: "Bianca Shiromoto · Desenvolvedora Front-end" / "Bianca Shiromoto ·
  Front-end Developer".
- **Seletor de idioma**: segue o protótipo (duas opções com a ativa destacada), mas com os
  nomes por extenso, "Português | English", em vez de "PT | EN" (WCAG 2.5.3),
  não um botão único que alterna.
- **Idioma do navegador**: considera só a primeira língua preferida.
- **Fonte**: a forma de carregar a fonte JetBrains Mono (o protótipo usa um serviço externo)
  é decisão do plano, considerando privacidade e dependências.
- **Fora do escopo**: projetos, trajetória, rodapé (inclusive o CV e o e-mail do rodapé) e
  publicação.
- **Pendências**:
  - **Nesta feature (bloqueia a conclusão)**: adicionar os PDFs reais do currículo em PT e
    EN, fornecidos pela dona, quando existir a pasta de arquivos públicos do site (FR-027).
  - **Em specs futuras**: seta do topo no computador apontando para Projetos (spec de
    Projetos).
