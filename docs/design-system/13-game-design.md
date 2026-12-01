# 13 · Design dos minijogos

## Objetivo
Tornar cada jogo uma prática do conteúdo do ENEM com regras claras, feedback imediato e fim satisfatório.

## Princípios
- **Uma instrução principal por vez.**
- O jogo ensina: o erro mostra o porquê, não só "errado".
- Começar fácil e terminar com um resumo do que reforçar.
- Sem punição por errar. No máximo, menos XP.

## Análise dos jogos

Notas de 0 a 2 em 10 critérios, lidas no código em 29/11/2026. "?" quer dizer **não verificado**, e não deve ser tratado como nota.

**Critérios**

| Nº | Critério |
|---|---|
| 1 | Objetivo pedagógico claro |
| 2 | Instrução curta |
| 3 | Feedback imediato |
| 4 | Feedback explicativo no erro |
| 5 | Progressão ou dificuldade |
| 6 | Resumo final |
| 7 | XP justo |
| 8 | Rejogabilidade |
| 9 | Teclado e leitor de tela |
| 10 | Funciona de verdade |

**Notas**

| Jogo | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Quebra-cabeça Histórico | 1 | 2 | 1 | 0 | 1 | 1 | 2 | 1 | ? | 2 |
| Conecte os Conceitos | 2 | 2 | 2 | 1 | 0 | 1 | 2 | 0 | ? | 2 |
| Linha do Tempo | 2 | 2 | 1 | 1 | 0 | 1 | 2 | 1 | ? | 2 |
| Investigação ENEM | 2 | 2 | 2 | 1 | 0 | 2 | 2 | 0 | ? | 2 |
| Desafio Relâmpago | 2 | 2 | 2 | 1 | 1 | 2 | 2 | 1 | ? | 2 |
| Monte a Fórmula | 2 | 1 | 2 | 1 | 1 | 1 | 2 | 1 | ? | 1 |
| Lumiri Running | – | – | – | – | – | – | – | – | – | **0, não existe** |
| Cartas do Conhecimento | – | – | – | – | – | – | – | – | – | **0, não existe** |

### O que foi visto no código

**Quebra-cabeça**
- Vários quebra-cabeças (`PZ`), escolhidos por pílula, com ✓ nos concluídos.
- Conta jogadas e dá 30 XP.
- O vínculo com o conteúdo é a legenda final do lugar.
- Proposta: uma pergunta curta sobre o lugar revelado.

**Conecte os Conceitos**
- Liga lugar a conceito e conta erros.
- Dá 40 XP fixos.
- Sempre o mesmo conjunto (`CN`).
- Proposta: sortear de 4 a 5 pares de um banco maior e explicar cada par ao errar.

**Linha do Tempo**
- 6 marcos embaralhados, ordenados arrastando, com verificação.
- Proposta: ao errar, indicar quais estão fora de lugar e mostrar o ano depois de acertar.

**Investigação ENEM**
- Múltipla escolha (`mc`) com gráfico.
- XP proporcional aos acertos e lista do que reforçar.
- Proposta: explicação curta após cada resposta, e não só no final.

**Desafio Relâmpago**
- Várias rodadas temáticas (`REL`) e temporizador opcional de 15 s.
- Combo de sequência, XP proporcional e resumo.
- É o jogo mais completo; serve de modelo para os outros.

**Monte a Fórmula**
- Validação por equivalência, que funciona.
- A ilustração da cena está vazia (D3).
- Proposta: corrigir a arte e dar uma dica progressiva em 3 níveis.

**Lumiri Running e Cartas**
- Existem só como arte na apresentação, com rótulo "Em desenvolvimento".
- Não anunciar como disponíveis.
- A especificação deles depende de aprovação.

## Regras visuais
- Cabeçalho com nome do jogo (T2), uma linha de instrução e a área do jogo.
- A capa (`capas/jogo-*.jpg`) aparece na lista de missões, não dentro do jogo.

## Regras de comportamento
- Resultado sempre com acertos, o que reforçar, XP e duas saídas: "Próxima missão" e "Voltar às missões" (já existe em `gameDone`).
- Jogar de novo é permitido, mas o XP é dado uma vez por id.

## Tokens
Cores de estado em [02-color.md](02-color.md) e o combo em [15-feedback-and-rewards.md](15-feedback-and-rewards.md).

## Exemplos
"Arraste os marcos do mais antigo ao mais recente."

## Contraexemplos
"Neste jogo você vai organizar acontecimentos históricos da cidade de São Paulo em ordem cronológica, arrastando cada cartão até a posição correta e depois clicando em verificar para conferir."

## Acessibilidade
Cada jogo precisa ser concluível por teclado e com leitor de tela (critério 9, não verificado). É a próxima verificação a fazer.

## Responsividade
- Jogos de arrastar a 320 px com alvos de pelo menos 44 px.
- A Linha do Tempo em lista vertical.

## Critérios de aceite
- Instrução com no máximo 12 palavras.
- Erro com explicação.
- Resumo final.
- Conclusão por teclado.
- Nenhum jogo inexistente anunciado como disponível.

## Implementado (Etapa D, 30/11/2026)

| Jogo | Antes | Agora |
|---|---|---|
| Conecte os Conceitos | No erro, só "Esse par não combina" | "Quase! “X” não é de Y. Pista: …", usando a explicação que já existia nos dados (`CN`). A pista some ao acertar. |
| Linha do Tempo | "N eventos fora de ordem. Ajuste e verifique de novo." | A mesma frase, com uma pista concreta: "“A” aconteceu antes de “B”". |
| Monte a Fórmula | Ilustração vazia (`#ill0` a `#ill2` não existiam) | 3 cenas originais simples (estação, construção com medidas, mercado com moedas), nas cores da SApólis |
| Investigação e Relâmpago | Já explicavam o erro e a opção escolhida | Preservados, sem mudança |

O Monte a Fórmula já tinha um sistema de dicas, que foi mantido. Nenhuma regra de pontuação nem de XP mudou.
