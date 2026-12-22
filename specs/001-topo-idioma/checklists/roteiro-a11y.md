# Roteiro manual de acessibilidade (001-topo-idioma)

## Identificação

| Campo                   | Valor |
| ----------------------- | ----- |
| Feature                 |001       |
| Data                    | 22/12/2026      |
| Responsável             | Bianca      |
| Navegadores e versões   | Edge/Mozilla Firefox        |
| Leitor de tela e versão | TalkBack      |
| Sistema operacional     | Android      |

## 1. Só teclado

| Verificação                                                                   | Resultado (ok / falha / n.a.) | Observações |
| ----------------------------------------------------------------------------- | ----------------------------- | ----------- |
| A ordem de Tab segue a ordem visual e a do contrato da feature                | OK                              |             |
| Todo elemento interativo mostra foco visível                                  | OK                              |             |
| Nenhum foco fica escondido sob elementos fixos (ex.: seletor de idioma preso) | OK                              |             |
| Enter e Espaço ativam botões; Enter ativa links                               | OK                              |             |
| Esc fecha tooltips e menus e o foco fica em lugar previsível                  | OK                              |             |
| Não há armadilha de foco                                                      | OK                              |             |

## 2. Leitor de tela (NVDA e/ou VoiceOver)

| Verificação                                                              | Resultado | Observações |
| ------------------------------------------------------------------------ | --------- | ----------- |
| Os textos são pronunciados no idioma escolhido (PT e EN)                 | OK          | Testado no celular (TalkBack)             |
| Nomes de links e botões fazem sentido fora de contexto                   | OK          |             |
| Avisos como "abre em nova guia" são anunciados                           | OK          |             |
| Estados (aberto/fechado, selecionado) são anunciados                     | OK          |             |
| Imagens decorativas são ignoradas; as informativas têm texto alternativo | OK          |             |
| A navegação por títulos e marcos funciona                                | OK          |             |

## 3. Zoom e largura

| Verificação                                                            | Resultado | Observações |
| ---------------------------------------------------------------------- | --------- | ----------- |
| Zoom de 200% em 1280px: nada cortado nem sobreposto                    | OK          |             |
| 320px de largura: sem rolagem lateral                                  | OK          |             |
| Texto ampliado só pelo navegador (sem zoom de página) continua legível | OK          |             |

## 4. Movimento

| Verificação                                                                 | Resultado | Observações |
| --------------------------------------------------------------------------- | --------- | ----------- |
| Com "reduzir movimento" ativo, animações e rolagens suaves ficam desligadas | OK          |             |

## Conclusão

- Problemas encontrados: NDN
- Decisão (aprovado / corrigir antes de concluir): APROVADO
