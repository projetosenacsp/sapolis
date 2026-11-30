# 05 · Componentes

## Objetivo
Listar os componentes existentes, o uso correto de cada um e os estados obrigatórios.

## Princípios
- Reutilizar antes de criar.
- Cada componente tem os estados padrão, hover, foco, pressionado, desativado e, quando cabe, carregando, vazio e erro.

## Inventário (existente no `index.html`)

| Componente | Classe/função | Uso |
|---|---|---|
| Botão principal | `.btn` | Uma ação principal por tela |
| Botão secundário | `.btn2` | Ações de apoio |
| Pílula/filtro | `.pill`, `.pill.on` | Escolha entre opções |
| Controle segmentado | `.lseg` | Filtro da Biblioteca |
| Card | `.glass.card` | Agrupar um conteúdo |
| Chip | `.chip` | Aviso ou observação |
| Barra de progresso | `bar()`, `.seg` | Progresso real |
| Interruptor | `role="switch"` | Preferências |
| Modal (folha) | `#modal .sheet` | Premium, confirmações |
| Notificação | `notify()` | Aviso curto |
| Ilha dinâmica | `#isl` | Histórico recente |
| Spotlight | `#gt` | Tutorial |
| Selo beta | `tBeta()` | Marcar o que é demonstrativo |

## Regras visuais
- `.btn` com gradiente violeta. `.btn2` em superfície clara. No modo escuro, ambos claros.
- Selo beta sempre visível perto do conteúdo demonstrativo, não só no rodapé.

## Regras de comportamento
- Pressionar: escala `0.97` com `--ease-out` em 120 ms.
- Botão desativado explica por quê ("Responda para continuar").
- Modal fecha com Esc, com toque fora e com um botão explícito.

## Tokens
Os de [02-color.md](02-color.md), [04-spacing-layout.md](04-spacing-layout.md) e [07-motion.md](07-motion.md).

## Exemplos
Tela de jogo com uma `.btn` "Verificar" e uma `.btn2` "Dica".

## Contraexemplos
Duas `.btn` lado a lado com o mesmo peso visual.

## Acessibilidade
- Foco visível em todos os controles, com `:focus-visible` em contorno violeta de 2 px.
- O interruptor informa `aria-checked`, as pílulas informam `aria-pressed`. Ambos já existem.

## Responsividade
- Botões de largura total no celular. No desktop, largura pelo conteúdo, com mínimo de 200 px.

## Critérios de aceite
- Componente novo só com justificativa e todos os estados documentados.
- Teste de teclado em cada componente interativo.
