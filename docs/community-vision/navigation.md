> **Atualizado em 04/12/2026:** o feed agora fica dentro da aba Comunidade. A tabela abaixo descreve a versão anterior; a navegação atual está em [integration](integration.md).

# Navegação

## Entradas

| De onde | Botão | Abre | "Voltar" leva para |
|---|---|---|---|
| Explorar → Descubra São Paulo (cartão SApólis Vision) | Explorar Comunidade Vision | Feed | Explorar, na mesma posição de rolagem |
| Vision → Como funciona e privacidade | Comunidade Vision | Feed | Explorar |
| Tela de descoberta do Vision | Compartilhar descoberta | Editor no passo 2, com o lugar preenchido | Tela de descoberta |
| Tela de descoberta do Vision | Ver o que a Comunidade Vision descobriu | Feed | Tela de descoberta |

## Estados

A Comunidade Vision tem uma pilha de estados própria (`SapCV.nav.stack`), separada dos estados do Vision (câmera, mapa, descoberta).

| Estado | Tela |
|---|---|
| `feed` | Feed com filtros |
| `post` | Publicação com comentários |
| `new` | Editor, nos passos 1, 2 e 3 |
| `profile` | Perfil fictício |
| `me` | Meu perfil |
| `place` | Detalhes do lugar |
| `map` | Mapa de Descobertas |
| `saved` | Minhas descobertas salvas |
| `search` | Busca |
| `notif` | Notificações |

**Comportamento da pilha:**
- Cada tela nova empilha um estado e guarda a rolagem da anterior.
- "Voltar" desempilha. Com a pilha vazia, chama a origem registrada na abertura.
- Depois de publicar, os passos do editor saem da pilha e o feed aparece com a nova publicação no topo.

**Mapa interativo:** "Ver no mapa" abre o mapa do Vision, e "Voltar" retorna à Comunidade Vision. Se a pessoa seguir do mapa para uma descoberta, a navegação daí em diante é a do Vision.

## Acessibilidade

- **Filtros:** `role="tablist"`, com as setas ← → e as teclas Home e End.
- **Menu de cada publicação:** fecha com Esc ou com um toque fora dele.
- **Botões só de ícone:** têm `aria-label`. Curtir, salvar e seguir usam `aria-pressed`.
