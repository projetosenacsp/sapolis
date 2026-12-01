# Análise: movimento com molas (Apple)

**Fonte primária:** WWDC23, "Animate with springs". https://developer.apple.com/videos/play/wwdc2023/10158/. A transcrição completa foi lida em 30/11/2026.

**Sobre as Human Interface Guidelines:** https://developer.apple.com/design/human-interface-guidelines/ não pôde ser lida, porque o conteúdo é renderizado por JavaScript. Nada aqui foi tirado dela.

**Marcas:**
- **[Fato]**: está na fonte.
- **[Inferência]**: conclusão nossa.
- **[Proposta]**: decisão para a SApólis.

## O que a Apple diz

### Como descrever uma mola
- **[Fato]** A mola é descrita com dois parâmetros, **duração** e **bounce**. Massa, rigidez e amortecimento são considerados "pouco intuitivos".
- **[Fato]** A duração é **perceptual**: continua previsível quando o bounce muda. O tempo até a mola assentar de vez é menos previsível e não deve atrasar mudanças vistas pelo usuário.
- **[Fato]** O bounce vai de -1 a 1:

| Bounce | Comportamento |
|---|---|
| 0 | Curva suave, com uma cauda longa até o alvo |
| Maior que 0 | Passa do alvo e volta |
| Menor que 0 | Achatado, como a desaceleração de uma rolagem |

- **[Fato]** Cerca de **15%** de bounce dá uma mola levemente elástica e ágil. Cerca de **30%** já é bem elástica. Acima de **0,4**, use com cautela, porque pode parecer exagerado num elemento de interface.
- **[Fato]** "Na dúvida, bounce 0." É o padrão mais versátil, e molas sem quique são usadas em todo o iOS. Bounce entra para dar um toque mais lúdico ou no fim de um gesto, onde parece mais físico.

### Por que mola, e não curva
- **[Fato]** Uma curva Bézier com duração fixa não carrega velocidade inicial. No fim de um gesto, ela "para de repente".
- **[Fato]** A mola começa com qualquer velocidade. Se for interrompida, segue do ponto e da velocidade em que estava. Isso deixa as interrupções naturais.
- **[Fato]** Propriedades diferentes podem terminar em momentos diferentes, como objetos físicos.

## Inferências para a web
- **[Inferência]** CSS não tem uma mola nativa com velocidade inicial. A aproximação mais fiel é a função `linear()`, com pontos amostrados de uma mola física. Ela reproduz a forma da curva, mas não herda velocidade de gestos.
- **[Inferência]** Para interrupção contínua, por exemplo ao abrir e fechar a ilha rápido, a transição CSS retoma do valor atual, mas reinicia a curva. Fica aceitável em durações curtas, de 300 a 420 ms.
- **[Inferência]** Animar só `transform`, `scale` e `opacity` mantém a fluidez em celulares intermediários.

## Decisões da SApólis (implementadas em `motion/`)

| Token | Equivale a | Uso |
|---|---|---|
| `--spring` | Amortecimento 0,78, passagem de ~2% | Ilha, folhas, indicador da barra, balões |
| `--spring-soft` | Amortecimento 1,0, sem passagem, como o bounce 0 | Posições, alturas, troca de aba, barras de progresso |
| Mola do toque (motion.js) | Amortecimento 0,62, passagem de ~8% sobre uma compressão de 1 a 4,5% | Soltar botões e ícones |

- **[Proposta]** As durações seguem os valores pedidos pela equipe: toque 120 a 130 ms, interface 200 ms, aba 280 ms, cartão 320 ms, ilha 380 ms, balões 300 ms.
- **[Proposta]** Nenhuma mola da SApólis passa de 0,3 de bounce equivalente, seguindo a cautela da Apple acima de 0,4.
- **[Proposta]** Nada de vidro, transparência nova ou desfoque. Só movimento, por decisão da equipe.
