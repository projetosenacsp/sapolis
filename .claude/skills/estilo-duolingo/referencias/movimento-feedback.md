# Movimento, feedback, som e vibração

A Duolingo não publicou artigos sobre som nem vibração; essas regras são **propostas** nossas. O que tem base em fonte está marcado como **[Fato]**.

## Princípios

1. **Movimento tem função** [Fato]: chama atenção, recompensa ou explica. A Duolingo justifica a animação pelo valor de aprendizado e retenção.
2. **Resposta imediata:** toda ação reage em até 100 ms.
3. **Elástico e alegre:** curvas com leve "passada", como uma mola, nos momentos de alegria. Curvas secas nos toques.
4. **Proporcional:** quanto maior o feito, maior a celebração.
5. **Pode ser pulado:** nenhuma celebração prende a pessoa.

## Curvas e durações (proposta)

| Uso | Duração | Curva |
|---|---|---|
| Toque em botão (afundar) | 80 ms | `cubic-bezier(.3,0,.5,1)` |
| Seleção de opção | 120 ms | `--tap` |
| Faixa de resultado subindo | 200 ms | `cubic-bezier(.2,.8,.2,1)` |
| Barra de progresso avançando | 400 ms | `--pop` `cubic-bezier(.34,1.56,.64,1)` |
| Entrada de tela | 250 ms | deslizar 16 px e aparecer |
| Pulo de personagem (acerto) | 500 ms | `--pop` |
| Celebração de fim de lição | 1,2 a 2 s | sequência com botão "Continuar" visível desde o início |
| Marco (ofensiva de 7, 30, 100 dias) | 2 a 3 s | animação especial, que pode ser pulada |

## Microinterações por momento

### Durante o exercício
- **Selecionar opção:** borda e fundo de destaque, e a opção afunda 2 px.
- **Verificar:**
  - **Acerto:** a faixa verde sobe, toca o som de acerto, a barra de progresso avança com passada e o personagem dá um pulo ou faz um gesto. [Fato: cada personagem tem uma animação de acerto]
  - **Erro:** a opção treme na horizontal (3 ciclos, 6 px, 300 ms), a faixa vermelha mostra a resposta certa e toca um som grave e suave. Nada de som alto.
- **Sequência de acertos** (3, 5 e 10): rótulo "3 seguidas!" sobre a barra, brilho na barra e personagem comemorando. [Fato: existem animações de recompensa por sequência no meio da lição]

### Fim de lição
As telas aparecem uma de cada vez:
1. Personagem comemorando.
2. Blocos de estatística entrando um a um, com 120 ms entre eles.
3. Números de XP contando de 0 até o valor em cerca de 600 ms.
4. Se a ofensiva foi estendida: tela da ofensiva, com o número trocando com um "salto", seguida dos marcos e do baú.
- [Fato] A animação ao estender a ofensiva aumentou em 1,7% a permanência de usuários novos após 7 dias (número divulgado pela Duolingo).

### Marcos
- **Transformação especial do mascote**, como o "power-up" da fênix. [Fato]
- **Símbolo universal.** [Fato] O fogo foi trocado porque não é uma metáfora universal; teste se o seu símbolo funciona para o público.
- **Cartão para compartilhar**, opcional. [Fato]

## Som (proposta)

| Evento | Característica |
|---|---|
| Acerto | 2 notas ascendentes, curtas (≤ 200 ms), brilhantes |
| Erro | 1 nota grave, suave (≤ 250 ms) |
| Fim de lição | Acorde maior com "brilho" (≤ 1 s) |
| Marco | Fanfarra curta (≤ 2 s) |
| Toque | Clique suave, opcional |

- **Interruptor de som** nas preferências.
- **Nada toca antes do primeiro toque** do usuário.
- **O som nunca é a única pista** do que aconteceu.
- **Sons próprios:** gerados (Web Audio) ou licenciados. Nunca copie os sons da Duolingo.

## Vibração (proposta)

| Evento | Padrão |
|---|---|
| Acerto | 10 ms |
| Erro | 2 pulsos de 15 ms |
| Marco | `[20, 60, 20, 60, 40]` |

Só onde o aparelho suporta, com um interruptor próprio.

## Movimento reduzido

Com `prefers-reduced-motion: reduce`:
- Sem tremer, pular ou contar números. Troque por um fade de 150 ms e pelo valor final direto.
- A faixa de resultado aparece sem deslizar.
- O personagem mostra uma pose estática da emoção.

```css
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
}
```

## Contraexemplos

- Confete a cada resposta certa.
- Celebração de 5 s sem botão de pular.
- Erro com buzina, tela vermelha piscando ou personagem chorando.
- Animações em loop infinito em vários elementos ao mesmo tempo.
