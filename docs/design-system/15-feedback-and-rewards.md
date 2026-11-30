# 15 · Feedback e recompensas

## Objetivo
Fazer cada resposta ter retorno imediato e cada recompensa ser merecida e proporcional.

## Princípios
- **Imediato:** a resposta aparece em até 100 ms depois da ação.
- **Explicativo:** o erro mostra o porquê.
- **Proporcional:** a celebração cresce com o tamanho do feito.

## Níveis de feedback (proposta)

| Nível | Quando | Visual | Som | Movimento |
|---|---|---|---|---|
| 1. Resposta | Cada acerto ou erro | Borda, ícone e texto | Tom curto | Pulso único |
| 2. Sequência | 3 acertos seguidos | Combo "Sequência ×3" (existe no `mc`) | Tom duplo | — |
| 3. Conclusão | Fim do jogo ou da lição | Resumo, XP e próximos passos | Acorde | Entrada do resumo |
| 4. Marco | Conquista, nível novo | Lumiri e conquista | Acorde maior | Confete curto, que pode ser pulado |

## Regras visuais
- O XP ganho aparece perto da ação ("+40 XP") e depois soma no topo.
- A conquista mostra nome, motivo e arte. Nunca só "Conquista desbloqueada".

## Regras de comportamento
- `award()` dá XP uma vez por id. Repetir o jogo não dá XP de novo, mas mostra o resultado.
- O erro entra na revisão (`addRev`) com data real (proposta C1).
- Sem recompensa por ação sem aprendizagem (C2).

## Tokens
Ver os capítulos [07-motion.md](07-motion.md), [08-sound-haptics.md](08-sound-haptics.md) e [02-color.md](02-color.md).

## Exemplos
Relâmpago: acerto com pulso e tom, combo ao terceiro acerto, e no fim "Você acertou 3 de 3. Todos os temas dominados nesta rodada."

## Contraexemplos
- Confete a cada resposta.
- XP por abrir uma tela.
- "Errado." sem explicação.

## Acessibilidade
O resultado de cada resposta é anunciado em `aria-live="polite"`. A celebração não depende de som nem de cor.

## Responsividade
O resumo final cabe em 320 px sem rolagem horizontal.

## Critérios de aceite
- Todo jogo e toda lição têm os níveis 1 e 3.
- Nenhum XP sem uma ação de aprendizagem.
- Tudo funciona com som e movimento desligados.
