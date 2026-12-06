# Padrões de interação (05/12/2026)

Regras que valem para qualquer tela nova. Feedback e recompensa estão em [15-feedback-and-rewards](15-feedback-and-rewards.md), e som em [08-sound-haptics](08-sound-haptics.md).

## Decidir se algo deve animar

| Frequência | Decisão |
|---|---|
| Várias vezes por minuto (troca de aba, filtro, toque) | Movimento curto (≤ 340 ms), sem enfeite |
| Algumas vezes por sessão (abrir lição, ilha, modal) | Animação padrão (320 a 380 ms) |
| Raro (conclusão de missão, nível novo, primeiro acesso) | Pode celebrar |
| Ação pelo teclado | Só o pulso mínimo do `motion.js`, nunca uma animação longa |

Toda animação responde à pergunta "o que ela comunica?". Se a resposta for "fica bonito" e a pessoa vê a animação com frequência, ela sai.

## Causalidade e sincronia

- **Resposta certa ou errada:** som, vibração e efeito visual saem na **mesma chamada** (`FX.res`). Não crie caminhos paralelos.
- **XP:** o ganho abre a ilha, a ilha conta, e os números da página contam junto. Se subir de nível, o texto da ilha já diz isso, e o som de nível substitui o de XP.
- **Um som por ação.** Uma celebração nunca dispara dois efeitos sonoros.
- **Áudio** só depois de uma interação da pessoa. Os controles de volume e silêncio ficam no Perfil.

## Atenção

- Avisos aparecem uma vez e depois ficam disponíveis, sem insistir. Nada pisca sem parar.
- No máximo **um** movimento ambiente por tela.

## Contraexemplos

- Botão com brilho pulsando para sempre.
- Halo infinito pedindo atenção enquanto a pessoa lê.
- Entrada e saída com a mesma duração (a saída deve ser mais rápida).
