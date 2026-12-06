# Diretrizes de responsividade (05/12/2026)

Complementa o [11-responsiveness](11-responsiveness.md), com as regras aprendidas na auditoria de 05/12/2026.

## Larguras de verificação

| Largura | Por quê |
|---|---|
| 320 px | Menor celular suportado. Os textos quebram aqui primeiro. |
| 390 px | Celular mais comum. É a referência das capturas. |
| 430 px | Largura máxima do quadro do app |
| 768 px ou mais | Tablet e desktop: o quadro fica centralizado. Não há layout próprio. |

## Regras

1. **Texto que identifica (nome, título) tem prioridade de largura** sobre selos e botões. Selos vão para a linha secundária. Botões de texto viram ícones quando a linha aperta.
2. **Botões com largura fixa** quando o rótulo muda, como "Seguir" e "Seguindo", para não pular.
3. **Nada de rolagem lateral** na página. Carrosséis têm a própria rolagem e mostram a ponta do próximo cartão.
4. **Indicadores medidos** (filtros com destaque deslizante) são medidos **depois** que a tela aparece, num `requestAnimationFrame`, e de novo ao redimensionar. Uma tela escondida mede zero.
5. **Topo:** o conteúdo nunca colide com a ilha. A faixa sólida aparece depois de 8 px de rolagem.
6. **Títulos de seção** devem caber em uma linha em 390 px sempre que possível. Se quebrar, a quebra não pode separar uma unidade como "7 / Rotas".

## Critérios de aceitação

- Capturas em 320 e 390 px, nos modos claro e escuro, sem corte de nome, sobreposição ou rolagem lateral.
- Nenhum indicador com largura zero na primeira abertura.

## Não verificado

Ainda não houve verificação em aparelho real nem em tablet ou desktop. As capturas são feitas no Chrome sem interface.
