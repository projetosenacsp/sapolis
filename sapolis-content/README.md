# sapolis-content: banco de missões da SApólis

Banco educacional autoral das **100 missões** da SApólis. Cada missão tem 5 flashcards, pelo menos 2 minijogos, 1 desafio de aplicação e 1 plano de revisão. É produzido em lotes.

**Situação:** Lote 1 entregue (missões 1 a 20). Tudo está em **rascunho**, com revisão pedagógica, factual e autoral humana **pendente**. Não publicar antes dessas revisões.

## Estrutura

```text
missions/      um arquivo por disciplina (mathematics.json, physics.json…)
flashcards/    um arquivo por disciplina
mini-games/    um arquivo por mecânica (matching, timeline, knowledge-builder, investigation,
               quick-challenge, historical-puzzle, decision-lab, cooperative)
assessment/    application-challenges.json, review-plans.json
metadata/      sources.json, licenses.json, curriculum-map.json, validation-report.json
schema/        mission.schema.json, flashcard.schema.json, game.schema.json
tools/         gerador e validadores (fonte de autoria; não vai para o app)
INTEGRATION_GUIDE.md   como ligar este banco ao app
```

## Decisões de estrutura

1. **Organização dos arquivos:** segue a estrutura do pedido de expansão (por disciplina e por mecânica), e não a divisão "São Paulo / interdisciplinar" do pedido original. A ligação com São Paulo fica no campo `location` de cada missão.
2. **Uma única fonte de dados por atividade:** os dados de cada minijogo existem só em `mini-games/`. A etapa da missão aponta para ele por `activity_id`, e os campos `mini_games` e `flashcards` da missão guardam IDs. `application_challenge` e `review_plan` são objetos `{id, source}`.
3. **Campos acrescentados ao esquema original** (nada foi removido):
   - `number`: número global de 1 a 100;
   - `pedagogical_flow`;
   - `skill_code_status`;
   - `discover.verified_fact_sources`;
   - `review.notes`;
   - `lot`;
   - nos minijogos: `completion_criteria`, `review_status` e `math_check`.
4. **IDs estáveis:** `sapolis.<tipo>.<disciplina>.<NNN>[.<KK>]`, com `NNN` igual ao número da missão na lista original.
5. **Distribuição das 5 etapas de cada missão:** Descobrir → Compreender e praticar (cartas) → Minijogo 1 → Minijogo 2 → Aplicar e evoluir.

## Como regenerar

```bash
cd tools
python -X utf8 build.py
```

O gerador recusa gravar qualquer arquivo se uma verificação falhar. As verificações estão em `metadata/validation-report.json`.

## Fontes

Só são citadas páginas **abertas e conferidas** em 30/11/2026 (`metadata/sources.json`). Fatos conferidos na Wikipédia são fonte secundária e precisam ser confirmados em fonte institucional. BNCC, Instituto Butantan (ambos HTTP 403) e a página de rotulagem da ANVISA (HTTP 404) **não** puderam ser verificados e não são citados.
