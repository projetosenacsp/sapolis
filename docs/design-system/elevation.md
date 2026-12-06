# Elevação, sombras e brilhos (05/12/2026)

**Arquivo:** `ui/elevacao.css`, carregado por último. Ele substitui as sombras roxas pesadas e os halos permanentes por uma escala única, sem mudar cores, ilustrações nem a Lumiri.

## Diagnóstico

| Onde | Problema | Causa |
|---|---|---|
| Carrossel do Explorar | Mancha violeta sob o cartão central | `box-shadow` com violeta a 55% e desfoque de 34 px |
| Miniaturas do "Continue" e da Biblioteca | Sombra roxa escura sob quadrados de 52 px | `rgba(41,16,82,.6)` com deslocamento de 8 px |
| Cartão de nível do Perfil | Faixa luminosa violeta embaixo | Sombra inline com `rgba(91,33,245,.7)` e 50 px de desfoque |
| Item ativo da barra, botões no escuro | Halo violeta permanente | Sombras de 20 a 26 px com violeta entre 85% e 90% |
| Ilha | Halo violeta permanente no losango e sombra preta a 60% quando aberta, também no tema claro | `0 0 18px` violeta e `0 14px 30px rgba(0,0,0,.6)` |
| Conquista ativa (escuro) | Brilho em volta do ícone | `0 0 18px` violeta |
| Lumiri no escuro | Halo duplo rosa e violeta | Dois `drop-shadow` de 10 e 26 px |
| Gema do tutorial | Brilho pulsando sem parar | `@keyframes tgp` infinito animando `box-shadow` |
| Tokens | `--sh` redefinido em 6 lugares | Base, temas intermediários, monocromático, Vision e `noir.css` |

As artes com `drop-shadow` (Lumiri e ícones do tutorial) têm fundo transparente: canal alfa conferido no cabeçalho dos PNG. A sombra delas já acompanhava a silhueta, e só a intensidade foi reduzida.

## Escala

| Token | Uso | Claro | Escuro |
|---|---|---|---|
| `--el-1` | Cartão comum (`.glass`, via `--sh`) | `0 1px 2px` a 4% e `0 2px 8px` a 6% | nenhuma: borda e tom da superfície |
| `--el-2` | Botão, cartão com imagem, miniatura | `0 1px 2px` a 6% e `0 6px 14px` a 14% | `0 1px 2px` preto a 35% |
| `--el-3` | Pop-up, barra inferior, ilha aberta, balões | `0 2px 6px` a 6% e `0 18px 36px` a 20% | `0 16px 36px` preto a 70% |
| `--el-hi` | Realce de luz no topo | branco a 90% | branco a 5% |

- No tema claro, a cor das sombras é um grafite levemente frio (`--el-c: 24 18 38`). Nunca violeta saturado, então não há manchas.
- Brilho só aparece em dois casos:
  - estado ativo: a ilha tocando música, com halo de 14 px a 45%;
  - momento temporário: recompensa (`.glow`) e o alerta da ilha, que pulsa uma vez.

## Regras

1. Não resolver aumentando o desfoque: corrigir a origem (cor, deslocamento, camadas duplicadas).
2. Formas orgânicas (Lumiri, ícones recortados) usam `drop-shadow`, que segue a silhueta. `box-shadow` fica só para caixas.
3. Sombras não pulsam em laço. Elas podem acompanhar um movimento.
4. Selecionar um elemento muda cor, escala ou contorno, não o brilho.
5. No escuro, a separação vem de superfície e borda, não de halos.

## Verificação

- A sombra calculada (`getComputedStyle`) foi conferida nos dois temas para cartão, carrossel, miniatura, seta primária, item ativo da barra, barra inferior, ilha, lista de revisão, cartão de nível e conquista.
- Capturas de antes e depois a 390 px, nos dois temas, das telas Explorar, Biblioteca, Missões, Perfil, ilha aberta, conquista e primeiro acesso.

**Não verificado:** a aparência em telas físicas, com brilho e calibração diferentes.
