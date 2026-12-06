# Refinamento visual (05/12/2026)

O que mudou na composição e por quê. A origem é a [auditoria](auditoria-refinamento-2026-12.md).

Cores, tipografia e espaçamento continuam definidos em [02-color](02-color.md), [03-typography](03-typography.md) e [04-spacing-layout](04-spacing-layout.md). Este documento registra só as decisões de **hierarquia e excesso**.

## Princípios

1. **Uma ação principal por tela ou cartão.** As outras ações ficam com menor peso: seta, linha de lista ou link.
2. **Não repetir o mesmo conteúdo na mesma tela.** Se um item já aparece num bloco, ele não ganha outro bloco.
3. **Rótulos:** no máximo uma linha de rótulo em caixa-alta por cartão.
4. **Decoração sem função não custa processamento.** Fundo estático, nada de desfoque.
5. **A arte manda.** Cartões com ilustração não ganham brilhos, contornos ou selos extras.

## Mudanças por tela

| Tela | Antes | Depois |
|---|---|---|
| Explorar | Cartão de nível solto. "Continue" com botão de texto que cortava o título em 8 letras. Seção "Para você" com 1 item. | Nível compacto dentro de "Continue". O botão de texto virou uma seta circular, com o nome da ação mantido para leitores de tela. "Para você" virou um item de "Continue". |
| Explorar | "Descubra São Paulo" (Vision) seguido de "Descubra São Paulo em 7 Rotas" | A seção do Vision se chama "A cidade é sua sala de aula" |
| Desafios | Temporizador no topo. Os jogos apareciam 3 vezes: destaque, acesso rápido e lista. | Destaque com o jogo sugerido, depois os 5 cartões, depois o "Temporizador do Relâmpago" |
| Comunidade | Atalhos em blocos de 58 px. Cartão com duas linhas de rótulo. Nome do autor cortado em "C…". | Atalhos em pílulas de 38 px. Uma linha de rótulo ("Lugar · Relato de exemplo"). O selo "Perfil fictício" foi para a linha do @usuário. |
| Perfil | Três botões cinza iguais empilhados | Lista de linhas com ícone e seta |
| Topo (todas as abas) | O conteúdo passava por baixo da ilha | Faixa sólida (sem vidro) atrás da ilha a partir de 8 px de rolagem |
| Fundo | Manchas com desfoque de 70 px animadas sem parar | Degradê radial estático, com aparência equivalente |

## Contraexemplos (não fazer)

- Pôr um botão de texto largo ao lado de um título que precisa ser lido.
- Repetir a mesma lista de jogos ou rotas em dois blocos da mesma tela.
- Usar `backdrop-filter` para "dar acabamento" a uma superfície que já é opaca.
- Deixar um selo obrigatório (por exemplo "Perfil fictício") disputar largura com o nome da pessoa.

## Pendências

- Os selos pequenos sobre fotos ainda usam `backdrop-filter: blur(8px)`. Para tirar, é preciso escurecer o fundo deles e conferir a legibilidade em aparelho.
- Os cartões de minijogos seguem a mesma composição. Ficaram assim de propósito, porque a arte de cada um já os diferencia.
