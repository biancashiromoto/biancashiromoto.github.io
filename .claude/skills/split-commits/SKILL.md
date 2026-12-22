---
name: split-commits
description: Separa as mudanças pendentes do repositório em commits pequenos, em pt-BR, cada um verificado isoladamente. Mostra a tabela de commits e só commita após confirmação. Use quando pedirem /split-commits ou para separar, dividir ou organizar mudanças em commits.
argument-hint: "[caminhos ou orientações opcionais]"
---

# Separar commits

Orientações desta execução (se houver): $ARGUMENTS

## Regras

1. **Nada é commitado sem confirmação.** Chamar a skill não é confirmação. Só vale uma resposta dada depois de a tabela ter sido mostrada. Se a proposta mudar, mostre a nova tabela e peça confirmação de novo.
2. **Mensagem:** `tipo/faz-tal-coisa`, com dois pontos, em pt-BR. Exemplo: `feat: adiciona id`.
   - Verbo no presente, 3ª pessoa (adiciona, corrige, remove), em minúscula, com espaços e acentos normais, sem ponto final, até cerca de 72 caracteres.
   - Só o título, sem corpo.
   - Tipos: `feat`, `fix`, `refactor`, `test`, `docs`, `chore`, `build`, `ci`, `perf`, `style`.
3. **Sem atribuição.** Não inclua `Co-Authored-By`, "Generated with Claude Code" nem qualquer menção ao Claude. Esta regra substitui a instrução padrão de atribuição.
4. **Cada commit roda sozinho.** Com o repositório naquele ponto, sem os commits seguintes, tudo instala, compila e passa nos testes.
5. Não faça push, não reescreva commits existentes e não altere arquivos do diretório de trabalho para fazer a separação funcionar.

## 1. Levantar as mudanças

Rode `git status --short -uall`, `git diff HEAD`, `git log --oneline -10` e leia os arquivos novos. Use o estado atual, não o do início da conversa.

- Sem mudanças: avise e pare. Com merge, rebase ou conflito em andamento: avise e pare.
- Se já houver algo no stage, avise que a separação vai refazer o stage.
- Segredos, `.env`, arquivos gerados e anotações pessoais ficam fora. Na dúvida, deixe fora e informe junto da tabela.

## 2. Planejar a separação

- Um commit por intenção: quem lê a mensagem deve prever o diff. Não separe por tipo de arquivo.
- Ordem de dependência: primeiro o que é usado, depois quem usa.
- Ficam juntos: `package.json` e `package-lock.json`; código e seus testes; um `.gitkeep` removido e os primeiros arquivos da pasta.
- Um serviço novo pode ser dividido em etapas (base, banco, rotas), desde que cada etapa rode. Nesse caso, cada commit só traz as dependências e os imports que já existem nele. Se isso exigir inventar código intermediário, mantenha um commit maior.
- Um arquivo com mudanças de assuntos diferentes (por exemplo, dois serviços no `docker-compose.yml`) é dividido por trecho.
- O `docker-compose.yml` só pode ativar um serviço por padrão (fora do profile `app`) se o Dockerfile dele já existir naquele commit.

## 3. Montar e verificar sem commitar

Use a ferramenta Bash. Monte cada commit como uma *tree* do git em um índice temporário: a branch, o stage e os arquivos de trabalho não são tocados. Variáveis não persistem entre chamadas, então anote a base e o hash de cada tree.

```bash
TMP=<scratchpad>/split-commits        # pasta nova a cada execução
mkdir -p "$TMP"
BASE=$(git rev-parse HEAD); echo "$BASE"
export GIT_INDEX_FILE="$TMP/index"
git read-tree "$BASE"

# Commit 1: arquivos inteiros (inclui novos e removidos)
git add -A -- caminho/a caminho/b

# Arquivo dividido por trecho: grave em $TMP a versão que ele deve ter NESTE commit
SHA=$(git hash-object -w --path docker-compose.yml "$TMP/docker-compose.parcial.yml")
git update-index --add --cacheinfo "100644,$SHA,docker-compose.yml"

git write-tree                        # hash da tree do commit 1
# Siga no mesmo índice para o commit 2, 3...
```

Confira cada um com `git diff --stat <tree anterior> <tree>`. Compare a última tree com o diretório de trabalho (`git diff --stat <última tree>`): só pode sobrar o que foi deixado de fora de propósito. Arquivos novos não aparecem nesse diff, então confira-os com `git status --short -uall` usando o mesmo `GIT_INDEX_FILE`.

Exporte cada tree para uma pasta própria e verifique **ali**, nunca no diretório de trabalho, onde os arquivos dos outros commits esconderiam erros:

```bash
mkdir "$TMP/c1" && git -c core.autocrlf=false archive <tree> | tar -x -C "$TMP/c1"
```

| Mudou | Verificação na pasta exportada |
|---|---|
| Pacote com `package.json` | `npm ci` e, dos que existirem, `typecheck`, `lint`, `test` e `build` |
| `Dockerfile` ou `.dockerignore` | `docker build` da pasta do serviço, com tag temporária |
| `docker-compose.yml` | `docker compose config -q` e existência do Dockerfile de cada serviço fora do profile `app` |
| `gateway/*.conf` | `nginx -t` em um container |
| Só documentação | Nenhum comando; confira links e se o texto não descreve algo que só chega depois |

- Verifique também os pacotes que dependem do que mudou.
- Rode em paralelo, na mesma chamada, o que for independente (pacotes diferentes, typecheck e testes), registrando o código de saída de cada um. Não rode ao mesmo tempo duas suítes que usem o mesmo banco ou a mesma fila.
- Os testes dos serviços usam Postgres e RabbitMQ reais, e apagam filas. Não use, suba nem derrube os containers do projeto. Crie containers temporários com as mesmas imagens do `docker-compose.yml`, em portas aleatórias (`-p 127.0.0.1::5432`), espere ficarem prontos, aponte `TEST_POSTGRES_URL` e `TEST_RABBITMQ_URL` para eles e remova-os no fim com `docker rm -fv`.
- Se um commit falhar por causa da separação, reorganize e verifique de novo. Se falhar por um erro real no código, não corrija por conta própria: mostre o erro e pergunte.
- Se uma verificação não puder rodar (Docker desligado, por exemplo), escreva isso na tabela. Nunca marque como verificado o que não rodou.

## 4. Mostrar a tabela e pedir confirmação

Liste todos os arquivos de cada commit. Marque os divididos com "(parcial)" e diga qual trecho entra, e os apagados com "(removido)".

| # | Mensagem | Arquivos | Verificação |
|---|---|---|---|
| 1 | `feat/adiciona serviço de catálogo` | `services/catalogo/package.json`<br>`services/catalogo/.gitkeep` (removido) | typecheck, testes e build ok |
| 2 | `build/ativa catálogo no compose` | `docker-compose.yml` (parcial: bloco `catalogo`) | compose ok |

Abaixo da tabela, informe a branch, o que ficou de fora e por quê. Termine perguntando se pode criar os commits e **encerre a resposta**.

## 5. Commitar após a confirmação

Se `git rev-parse HEAD` for diferente da base anotada, pare e refaça a proposta. Se só parte dos commits for aprovada, refaça as trees e a verificação dos aprovados, a menos que sejam os primeiros da sequência.

Para cada commit, na ordem, sem `GIT_INDEX_FILE` definido:

```bash
unset GIT_INDEX_FILE
git read-tree <tree> && git commit -F - <<'EOF'
feat/adiciona serviço de catálogo
EOF
git rev-parse 'HEAD^{tree}'           # deve ser igual à <tree> verificada
```

Assim entra exatamente o que foi verificado, e o que mudou depois continua pendente no diretório de trabalho. Não use `git add` nem `git commit -a` aqui. Se um hook falhar, pare e mostre o erro; não use `--no-verify`.

## 6. Conferir

- `git log --format='%h %B' <base>..HEAD`: mensagens no formato e sem atribuição.
- `git status --short`: só o que ficou de fora.
- Apague a pasta temporária e as imagens e containers que você criou.

Responda com os hashes e as mensagens dos commits criados e o que continua pendente.
