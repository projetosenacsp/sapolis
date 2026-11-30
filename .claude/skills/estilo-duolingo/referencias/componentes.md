# Componentes

Os tokens usados aqui estão em [visual-tokens.md](visual-tokens.md). Todo componente precisa ter estes estados:
- padrão;
- pressionado;
- foco visível;
- desativado;
- e, quando fizer sentido, selecionado, correto e incorreto.

## Botão principal

```css
.btn{
  display:flex;align-items:center;justify-content:center;
  min-height:50px;width:100%;padding:0 20px;
  border:0;border-radius:var(--r);
  background:var(--brand);color:#fff;
  font:800 15px/1 var(--font);text-transform:uppercase;letter-spacing:.04em;
  box-shadow:0 var(--lip) 0 var(--brand-lip);
  transition:transform .08s var(--tap),box-shadow .08s var(--tap);
  cursor:pointer;
}
.btn:active{transform:translateY(var(--lip));box-shadow:0 0 0 var(--brand-lip)}
.btn:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.btn:disabled{background:var(--swan);color:var(--hare);box-shadow:0 var(--lip) 0 color-mix(in oklab,var(--swan) 80%,black);cursor:not-allowed}
```

### Variantes

| Variante | Fundo | Texto | Lábio | Uso |
|---|---|---|---|---|
| Secundário | `--snow` | `--accent` | — | Ação de apoio |
| Contorno | `--snow` | `--accent` | 2px `--swan`, base 4px `--swan` | "Pular", "Agora não" |
| Sucesso | `--ok` | branco | `--ok-lip` | "Continuar" após acerto |
| Erro | `--bad` | branco | `--bad-lip` | "Entendi" após erro |
| Texto | transparente | `--accent` | nenhum | Links ("Ver explicação") |

- **Uma ação principal por tela.** As outras são contorno ou texto.

## Opção de resposta (card selecionável)

```css
.opt{
  display:flex;align-items:center;gap:12px;
  min-height:56px;padding:12px 16px;width:100%;
  background:var(--snow);color:var(--eel);
  border:var(--bd) solid var(--swan);border-bottom-width:calc(var(--bd) + var(--lip));
  border-radius:var(--r);font:700 17px/1.3 var(--font);text-align:left;
}
.opt:active{transform:translateY(2px);border-bottom-width:calc(var(--bd) + 2px)}
.opt[aria-checked="true"]{border-color:var(--accent);background:var(--accent-soft);color:var(--accent-lip)}
.opt.is-ok{border-color:var(--ok);background:var(--ok-soft);color:var(--ok-lip)}
.opt.is-bad{border-color:var(--bad);background:var(--bad-soft);color:var(--bad-lip)}
```

- **Índice da opção:** um quadradinho com o número (1, 2, 3) à esquerda. Ele também serve de atalho de teclado.
- **Imagem na opção:** o card fica quadrado, com a ilustração em cima e a palavra embaixo.

## Banco de palavras (montar frase)

- Peças em forma de chip: 12 px de raio, borda de 2 px e lábio de 2 px.
- Tocar move a peça para a linha de resposta, e o espaço vazio que ela deixa fica marcado em `--swan`.
- A linha de resposta é sublinhada com linhas `--swan` de 2 px.

## Barra de progresso da lição

```css
.prog{height:16px;border-radius:999px;background:var(--swan);overflow:hidden}
.prog>i{display:block;height:100%;border-radius:inherit;background:var(--ok);
  position:relative;transition:width .4s var(--pop)}
.prog>i::after{content:"";position:absolute;left:8px;right:8px;top:4px;height:4px;
  border-radius:999px;background:rgb(255 255 255 / .35)}
```

- Fica à esquerda de um botão "×" para sair, que pede confirmação.
- Num combo de acertos, a barra mostra um rótulo acima dela ("3 seguidas!").

## Faixa de resultado (rodapé após responder)

A faixa sobe do rodapé em 200 ms.

| Resultado | Fundo | Conteúdo | Botão |
|---|---|---|---|
| Acerto | `--ok-soft` | Ícone ✓ em círculo, título "Mandou bem!" em `--ok-lip` | "Continuar" (sucesso) |
| Erro | `--bad-soft` | Ícone ×, título "Resposta correta:" e a resposta, explicação curta opcional | "Entendi" (erro) |

- O conteúdo é anunciado com `role="status"` ou `aria-live="polite"`.

## Trilha de níveis (mapa de progresso)

- **Círculos de 64 a 72 px** com lábio de 6 px e ícone branco no centro.
- **Estados do círculo:**

| Estado | Visual |
|---|---|
| Concluído | Cor da unidade |
| Atual | Cor da unidade, anel de progresso, balão "Começar" e leve pulso |
| Bloqueado | `--swan`, com ícone de cadeado `--hare` |

- **Disposição:** em leve zigue-zague. **Proposta:** se quiser se diferenciar da Duolingo, use onda suave ou grade.
- **Cabeçalho de unidade:** faixa sólida na cor da unidade, com título, descrição curta e botão "Guia".
- **Retorno:** uma seta flutuante leva de volta ao nível atual quando ele sai da tela.

## Cabeçalho de status (topo das abas)

- Mostra de 3 a 4 indicadores com ícone colorido e número em peso 800:
  - ofensiva (laranja);
  - moedas (azul ou amarelo);
  - vidas ou energia (vermelho, só se existir);
  - seletor de curso.
- **Tocar num indicador** abre um painel com explicação, nunca só um número.

## Navegação inferior

- De 4 a 5 abas com ícones ilustrados de 32 px, sem rótulo ou com rótulo curto.
- A aba ativa tem fundo `--accent-soft`, borda de 2 px `--accent` e 12 px de raio.
- Fica acima da área segura (`env(safe-area-inset-bottom)`).

## Cards de conteúdo (missões, conquistas)

- Fundo `--snow`, borda de 2 px `--swan` e 16 px de raio, sem sombra com desfoque.
- **Missão do dia:** ícone, título, barra de progresso (`.prog` com cor de atenção) e recompensa.
- **Conquista:** medalha ilustrada, nome, nível ("Nível 3 de 10") e barra.

## Modal e folha inferior

- **Folha inferior:** cantos superiores com 24 px de raio e uma alça de 40×5 px.
- **Celebração:** tela cheia com personagem, título display e botão de sucesso.
- **Fechamento:** Esc e toque fora fecham, exceto em confirmações destrutivas. O foco fica preso dentro do modal.

## Tela de fim de lição

1. Personagem comemorando (animação), com 40% da altura.
2. Título display, por exemplo "Lição concluída!".
3. De 2 a 3 blocos de estatística. Cada bloco tem borda e topo coloridos, um rótulo em caixa alta e um valor:
   - XP total (amarelo);
   - precisão (verde);
   - tempo (azul).
4. Botão "Continuar".
5. Em seguida, se houver: ofensiva estendida, missões completas e baú.

As telas aparecem **uma por vez**, nunca todas juntas.

## Estados vazios e erros

- **Estado vazio:** ilustração do personagem, uma frase e um botão ("Nada por aqui ainda. Bora fazer a primeira lição?").
- **Erro de rede:** personagem confuso, a frase "Sem conexão. Tente de novo." e o botão "Tentar de novo".
