# Auditoria de UX do SApólis

Feita em 29/11/2026, lendo o `index.html` (368 KB) e usando os resultados do teste de publicação anterior: 48 de 48 verificações OK em servidor HTTP local, sem Safari nem aparelho real.

Um botão só conta como funcionalidade quando o fluxo completo funciona.

**Classes**

| Classe | Significado |
|---|---|
| **A** | Preservar |
| **B** | Refinar visualmente |
| **C** | Melhorar funcionalmente |
| **D** | Corrigir (erro ou dado falso) |

**Campos de cada item**

| Campo | Abreviação |
|---|---|
| Estado atual | Estado |
| Problema | Problema |
| Impacto | Impacto |
| Referência | Ref. |
| Recomendação | Recom. |
| Prioridade (P0 a P3) | Prior. |
| Complexidade (baixa, média, alta) | Compl. |
| Riscos | Riscos |
| O que deve permanecer intacto | Intacto |

---

## D: Corrigir

### D1. Dados iniciais fictícios em `fresh()`
- **Estado:** Todo usuário novo começa com dados inventados: 1237 XP, 420 XP semanais, ofensiva de 11 dias e dois itens de revisão (`index.html`, linha 933).
- **Problema:** Apresenta progresso que o estudante não fez. Viola a regra de não usar dado fictício como real.
- **Impacto:** Alto. Mina a confiança no XP, no nível, na ofensiva e no ranking.
- **Ref.:** Brilliant: o progresso mostra o dominado e o pendente reais.
- **Recom.:** Usuário **novo** começa com 0 XP, sem dias e sem revisões. Os estados vazios ganham texto convidativo.
- **Prior.:** P0. **Compl.:** Baixa.
- **Riscos:** Telas que assumem valores maiores que zero podem quebrar com dados vazios, como a divisão no nível ou o pódio. É preciso testar o estado vazio.
- **Intacto:** **Progresso de quem já usa** (`localStorage` `sapolis3`). Não migrar nem zerar dados existentes.

### D2. Notificação falsa "Bruno ganhou 40 XP"
- **Estado:** Aparece após 16 s parado (linha 2177). Bruno faz parte do ranking fictício `FR`.
- **Problema:** Simula a atividade de outro usuário que não existe.
- **Impacto:** Médio. É uma função falsa apresentada como real.
- **Ref.:** Regra "não criar funções falsas".
- **Recom.:** Remover a notificação, ou trocar por um lembrete real e próprio, por exemplo "Sua revisão de hoje está pronta", que só aparece quando houver revisão pendente.
- **Prior.:** P0. **Compl.:** Baixa.
- **Riscos:** Nenhum relevante.
- **Intacto:** O componente de notificação `notify()`.

### D3. Monte a Fórmula sem ilustração · **CORRIGIDO (Etapa D)**
- **Estado:** A cena usa `<use href="#ill${F.ill}">`, mas não existe nenhum `<symbol id="ill…">` no arquivo.
- **Problema:** A área ilustrada aparece vazia.
- **Impacto:** Médio. Parece quebrado.
- **Recom.:** Criar os símbolos `ill0` a `ill2` em SVG simples e original, ou trocar por arte já existente do projeto. Não usar placeholder genérico.
- **Prior.:** P1. **Compl.:** Baixa a média, porque depende de arte.
- **Riscos:** Arte nova precisa seguir a direção visual de [06-iconography-illustration.md](../design-system/06-iconography-illustration.md).
- **Intacto:** A lógica de validação por equivalência.

### D4. Nome "Mariana" fixo · **CORRIGIDO (Etapa C)**
- **Estado:** As saudações, o ranking e o tutorial usam "Mariana" (linhas 1356, 1502 e 1590).
- **Problema:** Todo estudante é chamado de Mariana. O questionário não pergunta o nome.
- **Impacto:** Médio. A personalização é falsa.
- **Recom.:** Pedir um apelido opcional no questionário e guardá-lo só no aparelho. Sem nome, usar uma saudação neutra ("Bom dia.").
- **Prior.:** P1. **Compl.:** Baixa.
- **Riscos:** Mexe no questionário: adiciona um campo opcional, sem mudar a ordem.
- **Intacto:** A máquina de estados do primeiro acesso e o questionário atual.

### D5. Funções duplicadas `openModal` e `closeModal`
- **Estado:** Estão definidas duas vezes (linhas 1483 e 1511). A segunda sobrescreve a primeira.
- **Problema:** Código morto e risco de editar a versão errada.
- **Impacto:** Baixo para o usuário.
- **Recom.:** Remover a definição que não é usada, depois de confirmar qual delas vale.
- **Prior.:** P2. **Compl.:** Baixa.
- **Riscos:** Remover a versão errada.
- **Intacto:** O comportamento do modal Premium.

### D6. Tailwind via CDN em produção
- **Estado:** O script do Tailwind compila o CSS no navegador.
- **Problema:** Primeira carga lenta, e o próprio Tailwind avisa no console que não é para produção.
- **Impacto:** Médio, principalmente em celular com 3G.
- **Recom.:** Gerar um CSS estático só com as classes usadas, numa etapa única, mantendo o arquivo único. **Precisa de aprovação**, porque muda a forma de build.
- **Prior.:** P2. **Compl.:** Média.
- **Riscos:** Uma classe montada dinamicamente em JS pode ficar de fora.
- **Intacto:** A aparência pixel a pixel.

---

## C: Melhorar funcionalmente

### C1. Revisão espaçada com prazos fixos
- **Estado:** `addRev` grava `d:'amanhã'` como texto (linha 949). Nada é recalculado.
- **Problema:** A "revisão" não tem data real. "Amanhã" continua "amanhã" para sempre.
- **Impacto:** Alto para o aprendizado.
- **Ref.:** Brilliant: repetição espaçada com foco nos pontos fracos.
- **Recom.:** Guardar uma data ISO e calcular o texto na hora de exibir. Intervalos de 1, 3 e 7 dias são proposta nossa. A revisão some quando acertada.
- **Prior.:** P1. **Compl.:** Média.
- **Riscos:** Itens antigos com `d` em texto precisam ser convertidos com cuidado, sem apagá-los.
- **Intacto:** A lista de revisão existente.

### C2. "Registrar visita" dá +40 XP sem aprendizagem
- **Estado:** `visit(b)` chama `award(..., 40, ...)` direto.
- **Problema:** Recompensa sem esforço desvaloriza o XP.
- **Impacto:** Médio.
- **Recom.:** Fazer uma pergunta curta sobre o lugar e dar o XP só com resposta correta. Uma tentativa extra e sem punição.
- **Prior.:** P2. **Compl.:** Média, porque precisa de uma pergunta por lugar.
- **Riscos:** O conteúdo precisa de revisão pedagógica.
- **Intacto:** O XP já ganho por quem registrou visitas.

### C3. Etapa 5 da lição bloqueia até terminar todos os jogos da rota
- **Problema:** O estudante fica preso se não quiser jogar.
- **Recom.:** Deixar os jogos como recomendação e a etapa 5 como "pular por agora".
- **Prior.:** P2. **Compl.:** Baixa.
- **Riscos:** Pode mudar a conquista que depende da etapa.
- **Intacto:** O XP por lição e a sequência de 7 etapas.

### C4. Dois modelos de lição
- **Estado:** As rotas usam 7 etapas; História usa 4 camadas.
- **Problema:** A experiência fica inconsistente entre disciplinas.
- **Recom.:** Documentar os dois e decidir qual vira o padrão. **Precisa de aprovação.** Não unificar agora.
- **Prior.:** P3. **Compl.:** Alta.
- **Intacto:** As duas, até haver decisão.

### C5. Ranking da Comunidade demonstrativo · **CORRIGIDO (selo no Lab)**
- **Estado:** Usa nomes fixos em `FR` mais o estudante.
- **Problema:** Não está rotulado na própria tela; o aviso aparece só no rodapé do Perfil.
- **Recom.:** Selo "Demonstrativo" visível no pódio, ou trocar por "Seu recorde pessoal por semana", que é um dado real.
- **Prior.:** P1. **Compl.:** Baixa.
- **Intacto:** O visual e as animações do pódio.

### C6. Painel "Dominado / Precisa praticar" inexistente
- **Recom.:** Calcular por área a partir dos acertos guardados. É funcionalidade nova, por isso **precisa de aprovação**.
- **Prior.:** P2. **Compl.:** Média.

---

## B: Refinar visualmente

### B1. Camadas de CSS sobrepostas
- **Estado:** `:root` é redefinido várias vezes e há 22 usos de `!important`.
- **Problema:** É difícil prever qual regra vale. Ajustes pequenos quebram outras telas.
- **Recom.:** Consolidar os tokens num bloco único, sem mudança visual, e validar com capturas de tela antes e depois.
- **Prior.:** P2. **Compl.:** Média.
- **Riscos:** Regressão visual nos três modos de aparência.
- **Intacto:** A aparência atual.

### B2. Hierarquia de cabeçalhos
- **Estado:** Os tamanhos variam por tela: 38 px no Perfil, `.h2` nas telas internas e 22 a 24 px nos cards.
- **Recom.:** Escala de 3 níveis. Detalhes em [03-typography.md](../design-system/03-typography.md).
- **Prior.:** P2. **Compl.:** Baixa.

### B3. Expressões da Lumiri
- **Estado:** É a mesma imagem com classes de animação diferentes (happy, etc.).
- **Problema:** A Lumiri não "reage" de verdade.
- **Recom.:** Criar de 4 a 6 poses originais da Lumiri ligadas a estados reais. Depende de arte, que é candidata à Higgsfield com autorização.
- **Prior.:** P2. **Compl.:** Média.
- **Intacto:** O design da Lumiri.

### B4. Excesso de arte decorativa e de texto por card
- **Recom.:** Uma informação principal e uma ação por card. Detalhes em [14-content-and-microcopy.md](../design-system/14-content-and-microcopy.md).
- **Prior.:** P3. **Compl.:** Baixa, mas é trabalho tela a tela.

---

## A: Preservar

Itens que funcionam e não devem ser alterados sem motivo:

| Componente | Por que preservar |
|---|---|
| Máquina de estados do primeiro acesso | Apresentação → preferências → tutorial → app, com retomada após recarregar. Validada em teste. |
| Apresentação de 7 telas | Avisos "Em desenvolvimento" nas telas 3 a 6. |
| Tutorial spotlight da Lumiri | Foco preso no tutorial, Esc e setas. |
| Biblioteca estilo Apple Books | Filtro segmentado e capas com arte. |
| Modos de aparência | Roxo, Preto e branco e Branco, com transição circular. |
| SApólis Vision: mapa | Leaflet com 8 lugares. |
| SApólis Vision: câmera | Permissão só ao toque. A foto é descartada. Mensagem clara quando a permissão é negada. |
| "Continue praticando" | Sugestão de jogos relacionados após a lição. |
| Ilha dinâmica | Formato de diamante e histórico. |
| Laboratório de Redação | Avisa com honestidade que não é a correção do ENEM. |
| Modal Premium | Avisa que nenhuma compra é feita. |
| XP sem duplicação | `award` por id, validado em teste. |

---

## Funcionalidades que não existem (só arte)

| Item | Onde aparece | Situação |
|---|---|---|
| Lumiri Running | Apresentação, tela 3 | Não há jogo. Rotulado como em desenvolvimento. |
| Cartas do Conhecimento | Apresentação, tela 5 | Não há jogo. Rotulado. |
| Trilhas narradas | Apresentação | As "Trilhas para focar" existem como sons gerados; trilhas narradas, não. |
| Reconhecimento por foto | Vision | `VISION.endpoint=null`. O estudante escolhe o lugar manualmente. |
| ENEM Premium | Modal | Demonstrativo, sem cobrança. |

## Navegação

O app real tem 5 abas: **Biblioteca, Comunidade, Explorar, Desafios e Perfil**. A descrição em 3 áreas (Perfil, ENEM e Gamificação) não corresponde ao código. Qualquer mudança de navegação **depende de aprovação**.
