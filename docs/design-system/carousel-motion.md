# Carrossel principal do Explorar: movimento (05/12/2026)

**Arquivos:** `ui/carrossel.js` (motor) e `ui/carrossel.css`. O conteúdo dos cartões não mudou: Lumiri, rota real, missão do Lab (demonstração), SApólis Vision e Desafio relâmpago.

As regras gerais de movimento estão em [motion-system](motion-system.md). Este documento trata só do carrossel.

## Fontes consultadas

Li os arquivos `SKILL.md` do repositório `emilkowalski/skills` (licença MIT): `emil-design-eng`, `animate`, `apple-design`, `gestures`, `choreograph`, `improve-animations`, `review-animations`, `animation-performance` e `mobile-native`. Os arquivos auxiliares, como `STANDARDS.md` e `RECIPES.md`, não foram lidos. Nada foi instalado.

## O que havia antes

| Problema | Efeito |
|---|---|
| Rolagem nativa com encaixe e cartões presos às bordas | O primeiro cartão não tinha prévia à esquerda. |
| Escala calculada a partir da rolagem | No toque, não havia mola nem velocidade do gesto. |
| Ponto ativo mudava de largura | Mexia no layout a cada troca. |
| Sem avanço automático e sem pausa | — |

## Modelo

Uma única posição contínua, `pos`, medida em cartões, alimenta tudo: a posição, a escala, o escurecimento dos vizinhos e o indicador. Seguindo a skill `gestures`, não há animações paralelas que possam se desencontrar.

Cada cartão existe **uma vez** no DOM. A posição dele é `d = wrap(i − pos)`, a distância até o centro em cartões. Isso dá:
- o carrossel é **circular**: no 1º cartão, o último aparece à esquerda;
- não há conteúdo duplicado para leitores de tela nem ações repetidas.

| Grandeza | Valor |
|---|---|
| Escala dos vizinhos | 0,94 (`1 − 0,06·min(1,|d|)`) |
| Passo entre cartões | `W·(1+0,94)/2 + 10 px`, com prévia de cerca de 26 px de cada lado |
| Escurecimento dos vizinhos | Camada sólida `#07040D`, opacidade de até 0,42. Sem vidro nem desfoque. |
| Propriedades animadas | Só `transform` (por cartão) e `opacity` (camada). Nada de layout por quadro. |

## Estados

| Estado | Quando |
|---|---|
| Ativo | Parado num cartão. Só ele é lido e focável; os vizinhos ficam com `aria-hidden` e os botões fora do Tab. |
| Arrastando | Depois de 10 px na horizontal. O cartão segue o dedo 1:1, com captura do ponteiro. |
| Animando | A mola corre até o alvo. Tocar de novo **agarra** o carrossel na posição em que ele está. |
| Pausado | Pelo botão Pausar, ou por foco, hover, modal, aba oculta, fora da tela ou movimento reduzido |
| Fora da tela | O `IntersectionObserver` informa menos de 50% visível, e o relógio é desligado. |
| Interagindo | Por 15 s depois de qualquer toque, arrasto, seta, ponto ou tecla |

## Gestos

- `touch-action: pan-y`: a página continua rolando na vertical, e o carrossel cuida do eixo horizontal.
- O eixo é decidido depois de 10 px. Se for vertical, o carrossel larga o gesto.
- **Ao soltar**, a velocidade é medida nos últimos 100 ms:
  - acima de 0,3 px/ms, avança um cartão no sentido do gesto;
  - abaixo disso, avança só se o deslocamento passou de 30% do passo;
  - nos outros casos, volta ao mesmo cartão.
- Um arremesso avança no máximo um cartão por vez.
- **Mola:** integrada em JS a partir do **valor e da velocidade atuais**, por isso é interrompível. Amortecimento 1,0 sem arremesso e 0,86 depois de um arremesso (pequena passagem, sem balanço). Resposta de 0,40 a 0,42 s no gesto manual e de 0,52 s no avanço automático.
- **Toques que nunca viram clique:**
  - um toque durante uma animação ou um arrasto;
  - um toque num cartão vizinho, que em vez de disparar a ação traz o vizinho ao centro.

## Avanço automático

| Regra | Valor |
|---|---|
| Primeiro avanço | 8 s depois de abrir o Explorar sem interação |
| Intervalo | 8 s, contados depois de a transição estabilizar |
| Pausa depois de interagir | Pelo menos 15 s |
| Foco dentro do carrossel | Não avança até o foco sair |
| Hover (só com mouse) | Não avança enquanto o mouse estiver em cima |
| Aba oculta, fora da tela, outra aba do app | Relógio desligado. Volta a contar quando a condição acaba. |
| Modal, tutorial ou ilha aberta | Espera e tenta de novo em 3 s |
| Movimento reduzido | Desligado. O botão de pausa some porque não há o que pausar. |

- Existe **um único** temporizador. Toda reprogramação cancela o anterior, e um teste verifica isso.
- O avanço automático **não** anuncia nada ao leitor de tela e **não** move o foco. A navegação manual anuncia "Destaque N de M: título" numa região `aria-live="polite"`.

## Coreografia

1. O cartão central começa a se deslocar. Todos seguem a mesma mola, então não há atraso artificial.
2. O vizinho se aproxima e cresce de 0,94 para 1, enquanto perde o escurecimento.
3. Ao estabilizar, o novo cartão apresenta etiqueta, título, texto e Lumiri uma vez: opacidade de 0,4 para 1 e 6 px, em 300 ms, com atrasos de 0, 40, 70 e 90 ms.
4. O indicador (uma pílula de 22 px) desliza sobre pontos fixos, derivado de `pos`, sem mudar largura.

## Controles

| Controle | Detalhe |
|---|---|
| Setas | Visíveis com mouse. Circulares, nunca desabilitadas. |
| Pontos | Área de toque de 44 px |
| Pausar/Retomar | Visível em qualquer aparelho. Usa `aria-pressed` e um nome que muda. |
| Teclado no trilho | ← → Home End |
| Botão de cada cartão | Executa a ação real (rota, missão, mapa, minijogo) |

## Desempenho

- Um `requestAnimationFrame` só enquanto a mola corre. Ele é cancelado ao estabilizar e ao agarrar.
- Transformações escritas direto em cada cartão, sem variável CSS no pai.
- Cartões fora da janela (`|d| > 1,6`) ficam com `visibility: hidden`.
- `ResizeObserver` remede o trilho. A altura é fixa, então nada salta durante a navegação.

## Movimento reduzido

- O arrasto continua acompanhando o dedo, sem mola: ao soltar, o cartão vai direto ao alvo.
- Vizinhos sem escala.
- Sem apresentação do título e sem avanço automático.

## Testes (roteiro do Lab)

Os 18 itens pedidos estão cobertos por verificações automáticas no Chrome sem interface:
- alinhamento central e prévias nos dois lados;
- arrasto nos dois sentidos, setas, pontos;
- avanço depois de cerca de 8 s;
- pausa por toque, foco, fora da tela, aba oculta, modal e botão;
- temporizador único;
- toque durante a transição sem clique;
- movimento reduzido;
- botões internos;
- ausência de salto de layout.

**Não verificado:** a sensação da mola em celular real e o arrasto com o dedo de verdade. O teste simula eventos de ponteiro.
