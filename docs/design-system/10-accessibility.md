# 10 · Acessibilidade

## Objetivo
Garantir que qualquer estudante use o SApólis: teclado, leitor de tela, baixa visão, movimento reduzido e celular simples. A meta é WCAG 2.2 nível AA.

## Princípios
- Acessibilidade é critério de aceite, não melhoria futura.
- Toda informação tem equivalente em texto.

## Regras visuais
- Contraste AA: 4,5:1 para texto e 3:1 para ícones e bordas de controles.
- Foco visível em todo elemento interativo.

## Regras de comportamento
- **Camadas** (apresentação, questionário, tutorial, modal): prendem o foco, fecham com Esc e deixam o fundo `inert`. Já implementado com `syncInert()`.
- **Jogos de arrastar** (Linha do Tempo, Quebra-cabeça, Conecte): também funcionam com toque e com teclado, por selecionar e depois escolher o destino.
- **Temporizador do Relâmpago:** desligado por padrão e opcional (já é assim).
- **Resultados de resposta:** anunciados em `aria-live="polite"`.

## Estado atual (contagem no código)

| Atributo | Ocorrências |
|---|---|
| `aria-label` | 88 |
| `aria-hidden` | 60 |
| `aria-pressed` | 21 |
| `aria-checked` | 16 |
| `aria-live` | 3 (poucos para o número de jogos) |

## Tokens
Contorno de foco: `2px solid var(--v)` com afastamento de 2 px.

## Exemplos
No Conecte, Tab até o lugar, Enter para selecionar, Tab até o conceito e Enter para ligar. O resultado é anunciado.

## Contraexemplos
- Um jogo que só funciona arrastando com o mouse.
- Um erro indicado só por cor vermelha.

## Acessibilidade em outros modos
Testar com Texto Maior (zoom de 200%), sem perda de conteúdo.

## Responsividade
Zoom de 200% numa largura de 1280 px equivale ao layout de 640 px, que deve funcionar.

## Critérios de aceite
- Cada jogo pode ser concluído só com teclado.
- Cada resposta é anunciada.
- Nenhum texto com contraste abaixo de AA nos 3 modos.
