# 11 · Responsividade

## Objetivo
Funcionar bem do celular pequeno (320 px) ao desktop, com prioridade no celular.

## Princípios
- Celular primeiro. No desktop, a mesma coluna centralizada, não um layout novo.
- O conteúdo nunca é cortado nem rola na horizontal.

## Regras visuais
- Larguras de referência: 320, 360, 390, 430, 768 e 1280 px.
- Texto grande com `clamp()`, como já se faz em `.hwel`.
- Arte flexível: abaixo de 360 px, a arte cede espaço ao texto, nunca o contrário.

## Regras de comportamento
- `env(safe-area-inset-*)` no topo e na navegação (já existe).
- O teclado virtual não cobre o campo ativo do Laboratório de Redação.
- Mapa e câmera ocupam a largura total, com controles alcançáveis pelo polegar.

## Tokens
Pontos de quebra usados hoje: `max-width: 359px` e os breakpoints do Tailwind (`sm` 640, `md` 768).

## Exemplos
No Explorar a 320 px, o botão "Explorar" foi para a direita para não cobrir "Geografia" (correção feita).

## Contraexemplos
Um card de jogo com grade de 4 colunas fixas a 320 px.

## Acessibilidade
Detalhada em [10-accessibility.md](10-accessibility.md), na parte de zoom.

## Responsividade
Este capítulo é a referência.

## Critérios de aceite
- Captura de tela nas 6 larguras, sem sobreposição nem rolagem horizontal.
- Teste em Safari iOS real antes de declarar compatibilidade com iPhone. Isso ainda não foi feito.
