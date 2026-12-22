# Roteiro manual de acessibilidade (modelo)

Modelo reutilizável (princípio III da constituição). Para cada feature, copie este arquivo para
`specs/<feature>/checklists/roteiro-a11y.md` e preencha a cópia. Não preencha este modelo.

## Identificação

| Campo                   | Valor |
| ----------------------- | ----- |
| Feature                 |       |
| Data                    |       |
| Responsável             |       |
| Navegadores e versões   |       |
| Leitor de tela e versão |       |
| Sistema operacional     |       |

## 1. Só teclado

| Verificação                                                                   | Resultado (ok / falha / n.a.) | Observações |
| ----------------------------------------------------------------------------- | ----------------------------- | ----------- |
| A ordem de Tab segue a ordem visual e a do contrato da feature                |                               |             |
| Todo elemento interativo mostra foco visível                                  |                               |             |
| Nenhum foco fica escondido sob elementos fixos (ex.: seletor de idioma preso) |                               |             |
| Enter e Espaço ativam botões; Enter ativa links                               |                               |             |
| Esc fecha tooltips e menus e o foco fica em lugar previsível                  |                               |             |
| Não há armadilha de foco                                                      |                               |             |

## 2. Leitor de tela (NVDA e/ou VoiceOver)

| Verificação                                                              | Resultado | Observações |
| ------------------------------------------------------------------------ | --------- | ----------- |
| Os textos são pronunciados no idioma escolhido (PT e EN)                 |           |             |
| Nomes de links e botões fazem sentido fora de contexto                   |           |             |
| Avisos como "abre em nova guia" são anunciados                           |           |             |
| Estados (aberto/fechado, selecionado) são anunciados                     |           |             |
| Imagens decorativas são ignoradas; as informativas têm texto alternativo |           |             |
| A navegação por títulos e marcos funciona                                |           |             |

## 3. Zoom e largura

| Verificação                                                            | Resultado | Observações |
| ---------------------------------------------------------------------- | --------- | ----------- |
| Zoom de 200% em 1280px: nada cortado nem sobreposto                    |           |             |
| 320px de largura: sem rolagem lateral                                  |           |             |
| Texto ampliado só pelo navegador (sem zoom de página) continua legível |           |             |

## 4. Movimento

| Verificação                                                                 | Resultado | Observações |
| --------------------------------------------------------------------------- | --------- | ----------- |
| Com "reduzir movimento" ativo, animações e rolagens suaves ficam desligadas |           |             |

## Conclusão

- Problemas encontrados:
- Decisão (aprovado / corrigir antes de concluir):
