# Guia de integração: Lote 1 (missões 1 a 20)

**Para quem é:** Claude ou a pessoa que for ligar este banco ao app SApólis (`index.html` + `lab/`).

**Regras:**
- Não alterar a estética do app.
- Reutilizar a Biblioteca, os minijogos do Lab, o sistema de XP (`award`) e a revisão (`addRev`, `S.lab.rv`).
- Este guia só descreve a integração: **nada disto foi implementado no app ainda.**

## 1. Missões produzidas

| Nº | ID | Título | Local |
|---|---|---|---|
| 1 | sapolis.mission.matematica.001 | A Matemática das Construções | Edifício Copan |
| 2 | …matematica.002 | O Desconto do Mercado Municipal | Mercado Municipal |
| 3 | …matematica.003 | A Rota do Transporte Público | Transporte de SP |
| 4 | …matematica.004 | A Matemática da Água | Rio Tietê |
| 5 | …matematica.005 | Juros no Orçamento Estudantil | — |
| 6 | …matematica.006 | A Matemática das Vacinas | — |
| 7 | …matematica.007 | O Mapa da Cidade | Centro de SP |
| 8 | …matematica.008 | A Probabilidade do Jogo | — |
| 9 | …matematica.009 | A Estatística das Notas | — |
| 10 | …matematica.010 | A Função do Crescimento | — |
| 11 | …matematica.011 | A Curva da Bicicleta | — |
| 12 | …matematica.012 | A Energia da Conta de Luz | — |
| 13 | …matematica.013 | A Geometria do Ibirapuera | Parque Ibirapuera |
| 14 | …matematica.014 | A Matemática da Alimentação | — |
| 15 | …matematica.015 | O Desafio da Feira | — |
| 16 | sapolis.mission.fisica.016 | A Física do Transporte Urbano | Metrô de SP |
| 17 | …fisica.017 | A Força do Skate | — |
| 18 | …fisica.018 | A Energia do Elevador | — |
| 19 | …fisica.019 | A Física do Sol | — |
| 20 | …fisica.020 | O Som na Estação da Luz | Estação da Luz |

## 2. Flashcards de cada missão

O campo `missao.flashcards` traz os 5 IDs, que seguem o padrão `sapolis.flashcard.<disciplina>.<NNN>.01` a `.05`. Os dados estão em `flashcards/<disciplina>.json`.

## 3. Minijogos de cada missão

O campo `missao.mini_games` traz os IDs `sapolis.game.<disciplina>.<NNN>.01` e `.02`. Os dados estão em `mini-games/<arquivo-da-mecânica>.json`. As etapas 3 e 4 de cada missão apontam para eles por `activity_id`.

## 4. Como cada mecânica recebe os dados

| Mecânica do banco | Componente existente | Adaptação necessária |
|---|---|---|
| `conecte_as_ideias` | `LabMec.conecte` (lab/mecanicas.js) | `{rotulos:['Conceito','Relação'], pares: data.pairs.map(p=>[p.concept,p.relation,p.explanation])}` |
| `linha_do_tempo_viva` | `LabMec.linha` | `{eventos: data.events.map(e=>[e.sort_key,e.label,e.explanation,e.display])}`. O componente ordena pelo 1º campo e mostra o 4º. |
| `monte_o_conhecimento` | `LabMec.monte` | `{texto: data.template, distratores: data.distractors, expl: data.built_concept}`. As lacunas usam `[colchetes]`, o mesmo formato do componente. |
| `investigacao_enem` | `LabMec.investiga` | Converter `options`→`conclusoes` (`[texto, correta]`) e `evidences`→`evidencias` (`[texto, sustenta, porquê]`). Se `dataset.series` existir, vira `grafico.serie`. **Se for tabela (`columns`/`rows`), o componente atual não desenha tabelas: falta implementar a renderização.** |
| `desafio_relampago` | Motor `mc()` do index.html (Relâmpago) | Cada questão vira `['', question, options, answer, explanation, [-1,''], tema]`. O temporizador continua opcional. |
| `laboratorio_de_decisoes` | **Não existe** | Precisa de um componente novo: cenário, 3 ou 4 opções, consequência e qualidade (`adequada`, `parcial`, `inadequada`). |
| `cartas_do_conhecimento` (flashcards) | **Não existe** | Componente novo: virar a carta, "Acertei", "Preciso revisar", avançar e voltar. A arte das Cartas na apresentação é só ilustrativa. |

Exemplo de adaptador, a escrever em `lab/` (**proposta, não implementada**):

```js
const adapt = g => ({
  conecte_as_ideias: () => ['conecte', {rotulos:['Conceito','Relação'], pares:g.data.pairs.map(p=>[p.concept,p.relation,p.explanation])}],
  linha_do_tempo_viva: () => ['linha', {eventos:g.data.events.map(e=>[e.sort_key,e.label,e.explanation,e.display])}],
  monte_o_conhecimento: () => ['monte', {texto:g.data.template, distratores:g.data.distractors||[], expl:g.data.built_concept}],
})[g.mechanic]?.();
```

## 5. Como validar as respostas

- **Conecte:** o par correto é o próprio par de `data.pairs`.
- **Linha do Tempo:** `data.correct_order` (IDs dos eventos).
- **Monte:** `data.correct_order` (texto de cada lacuna, na ordem).
- **Investigação:** a opção com `correct: true`; as evidências com `supports: true`.
- **Relâmpago:** `answer` (índice de 0 a 3).
- **Decisões:** opções `adequada`, ou `parcial` com justificativa.
- **Desafio de aplicação:**
  - comparar com `expected_answer.value`, aceitando `expected_answer.tolerance`;
  - o estudante pode usar vírgula ou ponto, e o valor deve ser normalizado antes;
  - respostas abertas exigem revisão humana (`human_review_note`).

## 6. Como apresentar o feedback

- Usar `feedback_correct` e `feedback_incorrect` do minijogo e as explicações de cada item (`explanation`, `justification`, `consequence`).
- No erro, mostrar o "porquê" e permitir corrigir, como as mecânicas do Lab já fazem.
- Os sons e a ilha seguem o sistema existente (`FX.res`, `FX.done`, `award` → ilha de XP).

## 7. Como registrar o progresso

- Dar o XP com `award(id, xp, rótulo)`, que nunca paga duas vezes:
  - por etapa, com `id = <activity_id>`;
  - na conclusão, com `id = <mission.id>` e o valor de `reward.xp`.
- O progresso da missão pode seguir o modelo de `S.lab.p[missão] = {i, done, wr}`.

## 8. Como organizar as revisões

`assessment/review-plans.json` define:
- os gatilhos (carta "Preciso revisar", erro no jogo, erro no desafio, domínio);
- as recomendações;
- os intervalos propostos de 1, 3 e 7 dias.

Integrar com a lista "Para revisar" (`S.lab.rv`) e com `addRev`. A revisão espaçada com datas reais ainda **não existe** no app: hoje os prazos são textos fixos (item C1 da auditoria).

## 9. O que depende de implementação adicional

1. Componente de flashcards (virar, Acertei/Preciso revisar, navegação).
2. Componente do Laboratório de Decisões.
3. Tabelas no componente de Investigação.
4. Carregar o JSON (`fetch` de `sapolis-content/...`) e listar as missões na Biblioteca. A biblioteca atual tem 8 rotas fixas no código.
5. Revisão espaçada com datas reais.
6. Publicação: `sapolis-content/` está no `.vercelignore` (não vai para o site enquanto não for usado). Ao integrar, retire essa linha e mantenha só `sapolis-content/tools/` fora do site.

## 10. O que precisa de revisão antes de publicar

- **Todas as 20 missões:** revisão pedagógica, factual e autoral humana (`review.*` = `pendente`, `status_publicacao` = `rascunho`).
- **Fatos conferidos na Wikipédia** (missões 1, 2, 3, 4, 7, 13, 16 e 20): confirmar em fonte institucional.
- **Missão 14:** a norma de rotulagem não foi verificada (a página da ANVISA deu 404). A missão não cita a norma e usa só valores hipotéticos.
- **Códigos de competência e habilidade do INEP:** pendentes (`metadata/curriculum-map.json`).
- **Licença das páginas gov.br consultadas:** "a verificar".
