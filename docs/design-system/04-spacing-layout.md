# 04 · Espaço e layout

## Objetivo
Dar ritmo previsível e respiro, usando espaço em branco em vez de caixas dentro de caixas.

## Princípios
- Espaço agrupa melhor que borda.
- Uma coluna no celular. No desktop, a mesma coluna centralizada.

## Regras visuais
- Margem lateral de 16 px em telas até 390 px e de 20 px acima disso.
- No máximo um nível de card. Nunca card dentro de card com sombra.

## Regras de comportamento
- A barra de navegação inferior é fixa e respeita `safe-area-inset-bottom` (já implementado).
- O conteúdo nunca fica atrás da navegação.

## Tokens

**Espaçamento (proposta, base 4):** 4, 8, 12, 16, 20, 24, 32, 48.

**Raios usados hoje:**

| Raio | Uso |
|---|---|
| 99px | Pílulas e botões (29 usos) |
| 18 a 22px | Cards |
| 26px | Seções expansíveis |
| 9 a 14px | Elementos internos |

**Raios (proposta):**

| Token | Valor |
|---|---|
| `--r-pill` | 99px |
| `--r-card` | 22px |
| `--r-inner` | 14px |
| `--r-sm` | 9px |

## Exemplos
Os cards da Biblioteca com 16 px entre eles e 24 px entre seções.

## Contraexemplos
`.glass` dentro de `.glass`, cada um com sombra própria.

## Acessibilidade
Área de toque de no mínimo 44×44 px. Os botões atuais usam `min-h-[32px]` em alguns `summary`, que devem ser revistos.

## Responsividade
Larguras de teste: 320, 360, 390, 430, 768 e 1280 px. Sem rolagem horizontal.

## Critérios de aceite
- Nenhum espaçamento fora da escala em código novo.
- Nenhum alvo de toque menor que 44 px.
