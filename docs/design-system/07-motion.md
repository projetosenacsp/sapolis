# 07 · Movimento

## Objetivo
Usar o movimento para dar resposta e continuidade, nunca para atrasar o estudante.

## Princípios
- Movimento responde a uma ação. Quase nada se move sozinho.
- Rápido na entrada e suave na saída.
- Animar `transform` e `opacity`, não `width`, `top` ou `box-shadow`.

## Regras visuais
- Entrada de tela: deslizar 12 px e aparecer.
- Celebração: um pulso único. Confete só em marcos, como lição concluída ou conquista.

## Regras de comportamento
- Nada bloqueia a interação por mais de 300 ms, exceto celebrações de marco com botão "Continuar".
- O texto de boas-vindas com efeito de escrita (5 s) pode ser pulado com um toque.
- Com `prefers-reduced-motion` ou com a opção "Reduzir movimento" (`S.set.reduce`), trocar deslocamentos por fade de no máximo 150 ms.

## Tokens (atuais)

**Curvas:**

| Token | Valor | Uso |
|---|---|---|
| `--ease-out` | `cubic-bezier(.23,1,.32,1)` | Entradas |
| `--ease-io` | `cubic-bezier(.77,0,.175,1)` | Transições de tela |
| `--sp` | `cubic-bezier(.32,1.2,.5,1)` | Mola leve: acerto, seleção |
| — | `cubic-bezier(.16,1,.3,1)` | Curva mais usada hoje (19 vezes); unificar com `--ease-out` |

**Durações (proposta):**

| Uso | Duração |
|---|---|
| Toque | 120 ms |
| Elemento | 200 ms |
| Tela | 320 ms |
| Celebração | até 900 ms |

## Exemplos
A resposta certa faz a opção pulsar uma vez com `--sp` e o ✓ aparecer.

## Contraexemplos
- Capas da Biblioteca flutuando sem parar.
- Uma animação de 2 s antes de mostrar o resultado.

## Acessibilidade
Respeitar o movimento reduzido nos dois caminhos (sistema e preferência do app). Hoje há 5 ocorrências de `prefers-reduced-motion`; todas as animações novas também devem respeitar.

## Responsividade
Em telas pequenas, deslocamentos menores (8 px).

## Critérios de aceite
- Toda animação nova tem caminho de movimento reduzido.
- Nenhuma animação contínua passa de 1 elemento por tela.
