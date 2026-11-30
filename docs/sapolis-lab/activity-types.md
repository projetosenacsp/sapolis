# Mecânicas de atividade

Cada mecânica é um **componente reutilizável**: recebe dados estruturados e devolve o resultado. Assim, as missões do Lab, os jogos existentes e as atividades geradas pela IA usam o mesmo motor.

```text
render(host, dados, opções) → Promise<{acertos, total, erros:[...], conceitosParaRevisar:[...]}>
```

## Regras comuns
- A instrução tem no máximo 8 palavras.
- Toda interação tem botão de dica e botão de confirmar.
- **O erro mostra uma explicação e permite corrigir.** Não se perde vida e não há humilhação.
- **Acessibilidade em toda interação de arrastar:**
  - alternativa por toque (selecionar e depois escolher o destino);
  - alternativa por teclado (Tab, Enter e setas);
  - resultado anunciado em `aria-live`.
- O temporizador é opcional e desligado por padrão. A velocidade nunca é o critério principal.

## Mecânicas e relação com o que já existe

| # | Mecânica | Base existente | Prioridade |
|---|---|---|---|
| 1 | **Conecte as Ideias** | `connect()` (Conecte os Conceitos) | Fase 4, primeira leva |
| 2 | **Linha do Tempo Viva** | `timeline()` | Fase 4, primeira leva |
| 3 | **Monte o Conhecimento** | `model()` e `formulaHub` (Monte a Fórmula) | Fase 4, primeira leva |
| 4 | Investigação com evidências | `mc()` com gráfico (Investigação ENEM) | Fase 4, segunda leva |
| 5 | Descubra o Conceito (regiões na imagem) | Nova | Segunda leva |
| 6 | Laboratório de Decisões (narrativa com escolhas) | Nova | Segunda leva |
| 7 | Cartas de Descoberta (frente e verso) | **Não existe**; hoje as "Cartas do Conhecimento" são só arte da apresentação | Segunda leva |
| 8 | Desafio Cooperativo | Nova, depende de backend | Fase 7 |

**Regra de preservação:** os jogos atuais continuam iguais. As mecânicas novas são **novas funções** inspiradas neles, não reescritas das antigas. A migração dos jogos antigos para o motor novo só acontece se for aprovada.

## Especificação resumida

### 1. Conecte as Ideias
- **Dados:** `conceitos[]` e `pares[]`, com explicação para cada par.
- **Interação:** tocar em dois cartões cria uma ligação, ou arrastar uma linha. Uma ligação pode ser desfeita com um toque.
- **Confirmar:**
  - ligação certa: linha violeta acesa, cartões que se aproximam 4 px, brilho e Lumiri aprovando;
  - ligação errada: linha tracejada e a explicação do motivo.

### 2. Linha do Tempo Viva
- **Dados:** `eventos[]` com ano, título, imagem opcional e explicação.
- **Interação:** arrastar, ou usar os botões ↑ ↓ de cada cartão.
- **Confirmar:**
  - acerto: os cartões deslizam e uma linha liga os marcos, formando uma linha do tempo ilustrada com os anos;
  - erro: destaca só quem está fora do lugar.

### 3. Monte o Conhecimento
- **Dados:** `slots[]` (esquema ou fórmula) e `pecas[]`, com distratores opcionais.
- **Interação:** arrastar a peça até o espaço, ou tocar na peça e depois no espaço.
- **Feedback:** encaixe com leve "clique" visual, vibração de 10 ms se permitida, e espaço concluído destacado.

### 4. Investigação
- **Dados:** cenário, evidências[] (gráfico, mapa, texto) e conclusões[].
- **Interação:** selecionar as evidências que sustentam a conclusão e escolher ou escrever uma justificativa curta.
- **Gráficos:** dados reais com fonte, ou marcados como **"dados hipotéticos"**.

### 5. Descubra o Conceito
Imagem com regiões clicáveis (SVG). Cada região tem um nome acessível, e o teclado navega entre as regiões.

### 6. Laboratório de Decisões
Grafo de cenas: cada escolha leva a uma consequência explicada e fundamentada. Termina com uma síntese do caminho escolhido e dos alternativos.

### 7. Cartas de Descoberta
- Frente: pergunta. Verso: resposta, imagem e explicação curta.
- A carta vira em 300 ms; com movimento reduzido, faz um fade.
- "Preciso revisar" envia a carta para a revisão com data real.

### 8. Desafio Cooperativo
Ver [collaborative-missions.md](collaborative-missions.md).

## Missão demonstrativa: "Como a Revolução Industrial mudou as cidades?"

Autoral, História, cerca de 10 minutos.

| Etapa | Mecânica | Sem backend |
|---|---|---|
| 1. Descobrir | Descubra o Conceito (ilustração) | Individual |
| 2. Organizar | Linha do Tempo Viva | Individual |
| 3. Conectar | Conecte as Ideias | Individual |
| 4. Investigar | Investigação com gráfico **marcado como "dados hipotéticos"** | Individual |
| 5. Resolver juntos | Desafio Cooperativo | **Versão individual**, com o selo "Na versão em equipe, cada colega traz uma evidência" |
| 6. Evoluir | Tela final | Individual |

O conteúdo histórico precisa de revisão por um professor antes da publicação.
