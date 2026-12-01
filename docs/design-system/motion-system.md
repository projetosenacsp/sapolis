# Sistema de movimento (implementado)

**Arquivos:** `motion/motion.css` (tokens e transições) e `motion/motion.js` (toque com mola e reação dos ícones). Ambos são carregados por último no `index.html`.

O sistema substitui as curvas e durações soltas do [07-motion.md](07-motion.md). Os princípios daquele capítulo continuam valendo.

A base de pesquisa está em [../research/apple-motion-analysis.md](../research/apple-motion-analysis.md).

## Tokens

| Token | Valor | Uso |
|---|---|---|
| `--spring` | `linear()` de mola, amortecimento 0,78 (~2% de passagem) | Forma da ilha, folhas, indicador da barra, balões |
| `--spring-soft` | `linear()` de mola, amortecimento 1,0 | Posição, altura, troca de aba, barras |
| `--t-tap` | 130 ms | Resposta ao toque |
| `--t-ui` | 200 ms | Botões, ícones, cores |
| `--t-tab` | 280 ms | Mudança de aba e de tela |
| `--t-card` | 320 ms | Cartões, folhas, avisos |
| `--t-island` | 380 ms | Ilha dinâmica |
| `--t-bubble` | 300 ms | Balões da Lumiri |

Navegador sem `linear()`: as curvas caem para `cubic-bezier` equivalentes.

## Regras

1. **Só `transform`, `scale` e `opacity`.** Larguras e alturas só onde a forma realmente muda: a ilha e a barra.
2. **O toque usa a propriedade `scale`**, separada de `transform`, para não brigar com posições e rotações dos componentes.
3. **Um "aperto" por vez.** Os `:active` antigos ficam neutralizados quando o motion.js está ativo.
4. **Componentes com movimento próprio ficam de fora** do toque genérico:
   - peças, cartões e opções dos jogos do Lab;
   - regiões da ilustração;
   - ícones da barra, que têm reação própria.
5. **Movimento reduzido** (sistema ou Perfil): sem molas, sem entradas, sem piscadas. O que importa continua visível de forma estática.
6. **Sem vidro, transparência nova ou desfoque.**

## Comportamentos

| Componente | Comportamento |
|---|---|
| Botões e cartões | Comprimem conforme o tamanho (98,5% em cartões grandes, até 90% em ícones pequenos) e voltam com mola |
| Ícone da barra | Sai de 82% para 100% ao ser selecionado; o indicador desliza com mola em 420 ms |
| Ilha | Largura, altura e raio mudam com mola em 380 ms; o conteúdo entra em 180 ms |
| Balões da Lumiri (`.obb`, `.vbub`) | Crescem a partir da ponta (92% → 100%) em 300 ms |
| Avisos e folhas | Entram com mola em 320 ms |

## Transições de tela (Etapa B)

| Situação | Movimento |
|---|---|
| Tocar num **cartão** que abre tela interna (Biblioteca, Explorar, Desafios, Lab) | A nova tela se revela por um recorte que parte do retângulo e do raio do cartão tocado (380 ms, `--spring-soft`). O conteúdo aparece em seguida (240 ms, com atraso de 120 ms e pequeno escalonamento). |
| Trocar de aba | Desliza 18 px no sentido da navegação: aba à direita vem da direita, aba à esquerda vem da esquerda (280 ms) |
| Voltar de uma tela interna | Desliza da esquerda |
| Preferências (`#ob`) e tutorial (`#gt`) | Entram suavemente, em vez de surgir de uma vez |

Regras:
- Só cartões com pelo menos 120×60 px disparam a expansão. Botões pequenos e passos internos (lição, jogo) não disparam.
- Nada usa a API View Transitions, então funciona em qualquer navegador moderno.
- A rolagem continua nativa; a troca de aba volta ao topo sem animação de rolagem.

## Testes (roteiro do Lab)
- **Testado:**
  - curvas `linear()` ativas;
  - ilha com 380 ms;
  - indicador com mola;
  - toque comprime e volta com mola;
  - ausência de aperto duplo;
  - reação do ícone;
  - nada animado com movimento reduzido.
- **Não testado:** a sensação visual em aparelho real. O navegador headless não desenha os quadros da animação.
