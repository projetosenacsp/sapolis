# 02 · Cor e modos de aparência

## Objetivo
Garantir contraste, identidade violeta e coerência nos três modos: Roxo original (escuro roxo), Branco (claro) e Preto e branco.

## Princípios
- Violeta é a identidade. Verde, vermelho e âmbar existem só como cores de estado.
- A cor nunca é a única pista. Todo estado também tem ícone ou texto.
- Pouco roxo nas superfícies grandes. O roxo fica nos acentos (pedido do próprio usuário).

## Regras visuais
- Fundo claro `--bg` quase branco. Cards em vidro claro (`--glass`) com borda sutil (`--gb`).
- Modo escuro em roxo profundo, igual ao da apresentação, com botões claros.
- Botão principal com o gradiente `--g` e texto branco.

## Regras de comportamento
- A troca de modo usa a transição circular existente (View Transitions). Com movimento reduzido, a troca é instantânea.
- O botão do topo sempre alterna entre claro e escuro roxo. O modo Preto e branco fica só em Preferências.

## Tokens (valores atuais no `index.html`)

| Token | Claro | Uso |
|---|---|---|
| `--bg` | `#FAFAFC` | Fundo |
| `--ink` | `#14101F` | Texto principal |
| `--mute` | `#5A5270` | Texto secundário |
| `--lil` | `#6D28D9` | Acento e links |
| `--v` | `#7C3AED` | Violeta principal |
| `--gb` | `rgba(91,33,185,.11)` | Borda de card |
| `--chip` | `rgba(109,40,217,.07)` | Fundo de chip |
| `--seg` | `rgba(91,33,185,.14)` | Trilho de progresso |
| `--out` | `#EAE6F4` | Contornos |

**Estados (proposta):**
- Sucesso `#10B981`, já usado no feedback de redação.
- Erro `#E11D48`.
- Atenção `#D97706`.

> A seção `:root` é redefinida várias vezes. A consolidação está no roadmap (item B1). Ao mudar uma cor, conferir todas as redefinições.

## Exemplos
Acerto: borda verde, ícone ✓ e o texto "Correto". Os três juntos.

## Contraexemplos
- Erro indicado só por borda vermelha.
- Fundo de tela inteira em gradiente roxo saturado no modo claro.

## Acessibilidade
- Contraste mínimo de 4,5:1 para texto normal e 3:1 para texto grande e ícones (WCAG 2.2 AA).
- Conferir o contraste de `--mute` sobre `--glass` nos três modos.

## Responsividade
A cor não muda com a largura da tela.

## Critérios de aceite
- Toda cor nova vira token.
- Contraste AA verificado nos três modos.
- Nenhum estado depende só de cor.
