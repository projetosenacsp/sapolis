# Visual e tokens

Os valores abaixo são **propostas nossas** para reproduzir o estilo (veja a seção 7 de [estudo-duolingo.md](estudo-duolingo.md)). Não são medidas oficiais da Duolingo. A cor da marca vem do app que está sendo construído.

## 1. Cor

### Estrutura
O estilo depende de quatro coisas:
- uma cor de marca saturada;
- uma cor de destaque secundária;
- cores de estado fortes;
- neutros claros sobre fundo branco.

Toda cor sólida usada em botão ou card ganha um "lábio": a mesma cor, mais escura, na faixa inferior.

### Regras
- **Saturação alta e cor plana.** Sem gradiente em superfícies de interface. Gradiente só em brilhos pequenos de ilustração.
- **Fundo branco** e muito espaço negativo.
- **Texto principal em cinza-escuro**, não preto puro.
- **Uma cor por função:**

| Função | Uso |
|---|---|
| Marca | Ação principal e progresso |
| Destaque | Seleção e informação |
| Sucesso | Acerto |
| Erro | Erro |
| Atenção | Ofensiva, moedas, avisos |

- **Verde e vermelho ficam reservados para acerto e erro**, se a marca não for verde nem vermelha. Se a marca for verde, o sucesso continua verde e a ação principal usa a marca.
- **Contraste:**
  - texto sobre cor saturada em branco, com peso 700 ou mais e tamanho de 15 px ou mais;
  - verificar contraste AA;
  - amarelo e verde-claro com texto branco costumam falhar e pedem texto escuro.

### Paleta neutra padrão (proposta)

| Token | Valor | Uso |
|---|---|---|
| `--snow` | `#FFFFFF` | Fundo |
| `--polar` | `#F7F7F7` | Fundo secundário |
| `--swan` | `#E5E5E5` | Bordas, trilho de progresso |
| `--hare` | `#AFAFAF` | Desativado, ícone inativo |
| `--wolf` | `#777777` | Texto secundário |
| `--eel` | `#4B4B4B` | Texto principal |

Estes nomes são só rótulos internos de token, e não precisam aparecer no app.

### Cores de estado padrão (proposta)

| Token | Cor | Lábio |
|---|---|---|
| `--ok` | `#3DBE29` | `#2E9420` |
| `--bad` | `#F2484B` | `#C9353A` |
| `--warn` | `#FFB020` | `#D98E00` |
| `--info` | `#1AA7EC` | `#1386BF` |

### Cálculo do lábio
Lábio = cor base com cerca de 20% a menos de luminosidade:
`color-mix(in oklab, var(--cor) 78%, black)`.

## 2. Tipografia

- **Arredondada, pesada e amigável.** Não use a Feather Bold, que é exclusiva da Duolingo.
- **Fontes livres que funcionam:**
  - **Nunito** (700, 800, 900): é a recomendada, com boa leitura em texto longo;
  - **Fredoka**: só para títulos;
  - **Baloo 2**: títulos com muita personalidade;
  - **Varela Round**: uma única espessura.
- **Botões e rótulos curtos:** caixa alta, peso 800, `letter-spacing: .04em`.
- **Poucos estilos:**

| Estilo | Tamanho | Peso | Entrelinha | Uso |
|---|---|---|---|---|
| Display | 32px | 900 | 1.1 | Fim de lição, marcos |
| Título | 24px | 800 | 1.2 | Título de tela, sempre à esquerda e na mesma posição |
| Subtítulo | 19px | 800 | 1.3 | Enunciado de exercício |
| Corpo | 17px | 600 | 1.45 | Texto |
| Botão | 15px | 800 | caixa alta | Botões |
| Legenda | 13px | 700 | — | Cor `--wolf` |

- O corpo já é seminegrito, porque o estilo tem pouco texto fino.

## 3. Forma

| Elemento | Raio | Borda | Lábio |
|---|---|---|---|
| Botão | 16px | — | 4px |
| Card / opção de resposta | 16px | 2px `--swan` | 4px (`border-bottom-width`) |
| Chip / selo | 12px | 2px | 2px |
| Barra de progresso | 999px | — | — |
| Ícone de nível (trilha) | círculo | — | 6px |
| Modal / folha | 24px no topo | — | — |

- Nenhum canto vivo.
- **Sombras planas, sem desfoque**: o lábio é a sombra. Evite `box-shadow` com blur, exceto em modais.

## 4. Espaço e layout

- **Base 4:** 4, 8, 12, 16, 20, 24, 32, 48.
- **Margem lateral:** 16 px no celular e 24 px no tablet. Conteúdo de lição com no máximo 600 px de largura, centralizado.
- **Lição:**
  - barra de progresso no topo;
  - enunciado;
  - área do exercício;
  - botão principal fixo no rodapé.
- **Espaço em vez de caixas:** agrupe com espaço, sem card dentro de card.
- **Alvos de toque** de no mínimo 48 px. Botão principal com 50 px de altura.

## 5. Ícones

- **Ilustrados e coloridos**, com formas cheias e cantos redondos. Sem traço fino.
- **Ativo e inativo:** o ícone ativo fica colorido sobre fundo de destaque claro e com borda da cor de destaque; o inativo pode ficar acinzentado.
- **Tamanhos:** 24, 32 e 40 px (ícones de navegação com 32 px).

## 6. Modo escuro (proposta)

Não há documentação pública.
- Fundo `#131F24` ou o equivalente escuro da marca.
- Superfícies `#1F2B31` e bordas `#37464F`.
- Texto `#F1F7FB`.
- As cores saturadas continuam iguais. Os lábios escurecem um pouco mais.

## 7. Tokens CSS prontos

```css
:root{
  /* marca do app: troque estas duas linhas */
  --brand:#7C3AED;
  --accent:#1AA7EC;

  --brand-lip:color-mix(in oklab,var(--brand) 78%,black);
  --accent-lip:color-mix(in oklab,var(--accent) 78%,black);
  --accent-soft:color-mix(in oklab,var(--accent) 14%,white);

  --ok:#3DBE29;--ok-lip:#2E9420;--ok-soft:#D7FFB8;
  --bad:#F2484B;--bad-lip:#C9353A;--bad-soft:#FFDFE0;
  --warn:#FFB020;--warn-lip:#D98E00;

  --snow:#FFFFFF;--polar:#F7F7F7;--swan:#E5E5E5;--hare:#AFAFAF;--wolf:#777777;--eel:#4B4B4B;

  --font:'Nunito',system-ui,sans-serif;
  --r:16px;--r-sm:12px;--lip:4px;--bd:2px;
  --tap:cubic-bezier(.3,0,.5,1);
  --pop:cubic-bezier(.34,1.56,.64,1);
}

@media (prefers-color-scheme:dark){
  :root{--snow:#131F24;--polar:#1F2B31;--swan:#37464F;--hare:#52656D;--wolf:#A0B0B8;--eel:#F1F7FB}
}

body{background:var(--snow);color:var(--eel);font:600 17px/1.45 var(--font)}
```

Fonte: `<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">`.
