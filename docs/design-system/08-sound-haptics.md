# 08 · Som e vibração

## Objetivo
Reforçar acerto, erro e conclusão sem incomodar o estudante.

## Princípios
- O som é opcional e pode ser desligado em Preferências (`S.set.sound`).
- A vibração é opcional (`S.set.haptic`) e só existe em aparelhos que suportam.
- O som nunca é a única pista. Sempre há também texto ou ícone.

## Regras visuais
Não se aplica.

## Regras de comportamento
- Os sons são gerados no navegador com Web Audio. Não há arquivos de terceiros.
- Acerto: tom curto ascendente. Erro: tom grave curto, nunca estridente. Conclusão: acorde breve.
- Nada toca antes do primeiro toque do usuário (exigência dos navegadores).
- As Trilhas para focar tocam só quando ativadas, com controle de pausa visível.

## Tokens (proposta)

| Evento | Duração | Vibração |
|---|---|---|
| Acerto | até 150 ms | 10 ms |
| Erro | até 200 ms | 20 ms |
| Conclusão | até 600 ms | `[15, 40, 15]` |

## Exemplos
Acerto no Relâmpago: um tom curto e o combo "Sequência ×3".

## Contraexemplos
- Som a cada rolagem.
- Erro com buzina.
- Música que começa sozinha.

## Acessibilidade
Tudo que o som comunica também aparece na tela e é anunciado em `aria-live`.

## Responsividade
Não se aplica.

## Critérios de aceite
- Com o som desligado, nenhum som toca em nenhum fluxo.
- Com a vibração desligada, `navigator.vibrate` nunca é chamado.
