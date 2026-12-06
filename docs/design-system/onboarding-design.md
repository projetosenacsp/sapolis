# Apresentação inicial (7 telas): design

**Arquivos:**
- `onboarding/onboarding.css`: estilos do refinamento.
- `index.html`: funções `tSlide`, `tImg` e `tGrp`, e a ação `tcard`.

**Referência visual:** Figma, página "Apresentação": https://www.figma.com/design/qIq3FvDZY2Am07kbMXGibW

## Regras
- **Estrutura preservada:** mesmas 7 telas, mesmo fluxo (Apresentação → Preferências → Tutorial → Plataforma), mesmas chaves salvas e mesmos textos aprovados.
- **Palco:** nas telas 3 a 6, arte, legenda e composição ficam centralizadas no espaço entre o título e o botão (`.tgrp`), sem sobrar vazio embaixo.
- **Selo "Em desenvolvimento · arte ilustrativa":** sempre **abaixo** da arte (`.tbcap .tai`), nunca por cima de placar ou HUD.
- **Artes:** só as originais. Na tela 5, as 3 cartas são **recortes da mesma arte** (`cartas-fotossintese`), não imagens novas.
- **Animações:**
  - só na entrada de cada tela;
  - nenhuma animação infinita nova (as flutuações que já existiam foram mantidas);
  - usam as molas de `motion/motion.css`;
  - com movimento reduzido, tudo aparece já no lugar.

## Tela a tela

| Tela | O que mudou |
|---|---|
| 1 · Boas-vindas | Palco um pouco maior; a Lumiri entra com mola; título de 29 px |
| 2 · Premium | Halo violeta sólido no lugar do disco branco; miniaturas com leve rotação (−5° a 4°) e entrada com mola |
| 3 · Running | Moldura de celular; selo abaixo da arte. Continua arte parada (decisão de 30/11/2026). |
| 4 · Quebra-cabeça | Arte centralizada; cadeia "CO₂ — Efeito estufa — Aquecimento global" se encaixa na entrada |
| 5 · Cartas | 3 cartas em leque (rotação −8°, 0°, 8°); tocar destaca uma carta (`aria-pressed`) |
| 6 · Trilhas | 28 barras de onda sonora decorativas, animadas só na entrada; sem player falso |
| 7 · Personalização | Checklist entra em sequência; balão entra como gota; botão "Personalizar meus estudos" |

## Acessibilidade
- As cartas são botões com `aria-label` ("Carta 2: Como acontece?, o processo") e estado em `aria-pressed`.
- A cadeia de conceitos tem `role="img"` com descrição. As ondas são decorativas (`aria-hidden`).
- Em 320 px, as peças da cadeia e as cartas encolhem para caber sem quebrar a linha.

## Testes
- Roteiro do Lab: 149 de 149. Regressão completa: 48 de 48, incluindo o fluxo de primeiro acesso e o selo "Em desenvolvimento" nas telas 3 a 6.
- Capturas em 320 e 390 px, nos modos claro e escuro.
- **Não testado:** aparelho real (Safari iOS e Android).
