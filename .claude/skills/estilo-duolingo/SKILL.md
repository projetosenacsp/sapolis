---
name: estilo-duolingo
description: Spec para criar a interface de qualquer app no estilo de design do Duolingo (lúdico, arredondado, colorido, com feedback imediato e personagem expressivo), adaptado à marca do app, sem copiar assets, mascote, fonte ou nome da Duolingo. Use quando o usuário pedir "estilo Duolingo", "design tipo Duolingo", "gamificado como o Duolingo", ou pedir para aplicar esta spec. Antes de desenhar, sempre pergunte o que será construído e qual é o foco, monte um plano e peça aprovação.
---

# Estilo Duolingo: spec para o Claude

Esta skill descreve **o estilo** de design do Duolingo para aplicá-lo em apps de qualquer tema. O estilo é feito de princípios, forma, ritmo, feedback e tom, e esses podem ser replicados. **A marca não pode**: nome, coruja Duo, fonte Feather Bold, logotipo, personagens e ilustrações da Duolingo. Cada app recebe cor, mascote e nome próprios.

## Fluxo obrigatório: não pule etapas

**Não escreva código nem desenhe telas antes do passo 5.**

1. **Pergunte o que a pessoa quer construir.** Pergunte o tipo de app, para quem é, em que plataforma (web, celular ou as duas) e se já existe marca: cor, nome, mascote.
2. **Entenda o foco.** Pergunte qual é a ação principal que o usuário repete (estudar, treinar, registrar, comprar...) e o que faz o app dar certo (hábito diário, conclusão de tarefas, aprendizado medido...). Use [referencias/plano-modelo.md](referencias/plano-modelo.md) como roteiro de perguntas.
3. **Decida o quanto do estilo aplicar.** Escolha um nível em [referencias/gamificacao-habito.md](referencias/gamificacao-habito.md#nível-de-gamificação):
   - **Completo:** ofensiva, XP, ligas, mascote.
   - **Médio:** feedback, celebração, progresso.
   - **Leve:** só a linguagem visual e o tom.

   **Gamificação não é obrigatória.** Um app de banco ou de saúde pode usar só a forma e o feedback.
4. **Monte o plano.** Siga [referencias/plano-modelo.md](referencias/plano-modelo.md). O plano define:
   - telas e fluxo principal;
   - estados (vazio, carregando, erro, sucesso);
   - tokens com a cor da marca do app;
   - nível de gamificação;
   - mascote, se houver;
   - quais dados são reais e quais são simulados.
5. **Peça aprovação do plano.** Só continue com um "sim".
6. **Crie o design** seguindo as referências abaixo, em etapas pequenas.
7. **Valide.** Teste larguras de 320 a 1280 px, teclado, contraste e movimento reduzido. Confira a lista de [referencias/checklist.md](referencias/checklist.md). Relate o resultado real, incluindo o que falhou e o que não foi testado.

## Os 10 princípios do estilo (resumo)

1. **Forma simples e reconhecível:** silhueta primeiro, o mínimo de detalhes que deixe o objeto óbvio.
2. **Tudo arredondado:** cantos generosos, formas cheias e "fofas", nenhum canto vivo.
3. **Cor viva e plana:** uma cor de marca saturada, cores de apoio vibrantes e fundo branco com muito respiro.
4. **Volume tátil nos botões:** botão sólido com uma "base" mais escura embaixo, que afunda ao ser tocado.
5. **Uma coisa por tela:** um exercício, uma pergunta, uma ação principal.
6. **Feedback imediato e explícito:** acerto e erro aparecem na hora, com cor, ícone, texto, som e movimento.
7. **Celebrar o esforço:** fim de lição, marcos e sequências ganham animação e personagem.
8. **Personagem com personalidade:** mascote e elenco reagem ao que o usuário faz. Peculiares, nunca genéricos.
9. **Voz divertida e humana:** frases curtas, humor leve, encorajamento. Nunca jargão nem frieza.
10. **Hábito sem punição excessiva:** ofensiva e metas pequenas, com folga (como o congelamento de ofensiva).

## Referências: leia conforme a tarefa

| Arquivo | Quando ler |
|---|---|
| [referencias/estudo-duolingo.md](referencias/estudo-duolingo.md) | Para entender de onde vem cada regra (fatos com fonte) |
| [referencias/visual-tokens.md](referencias/visual-tokens.md) | Sempre que for desenhar: cor, tipografia, forma, espaço, tokens CSS |
| [referencias/componentes.md](referencias/componentes.md) | Botões, cards, exercícios, barra de progresso, navegação, modais |
| [referencias/ilustracao-personagem.md](referencias/ilustracao-personagem.md) | Mascote, elenco, ilustrações e ícones |
| [referencias/movimento-feedback.md](referencias/movimento-feedback.md) | Animações, som, vibração, telas de acerto, erro e conclusão |
| [referencias/gamificacao-habito.md](referencias/gamificacao-habito.md) | Ofensiva, XP, ligas, metas, conquistas |
| [referencias/voz-texto.md](referencias/voz-texto.md) | Todo texto da interface |
| [referencias/plano-modelo.md](referencias/plano-modelo.md) | Passos 1 a 4 do fluxo |
| [referencias/checklist.md](referencias/checklist.md) | Passo 7 |

## Limites

- **Não usar:**
  - o nome "Duolingo";
  - a coruja Duo ou personagens parecidos com ela;
  - a fonte Feather Bold;
  - o verde `#58CC02` como cor de marca;
  - ilustrações, sons ou logotipo da Duolingo.
- **Não fazer o app parecer a Duolingo.** O estilo deve ser reconhecível como "lúdico e arredondado", não como "imitação".
- **Não inventar dados**, como números de usuários, rankings com pessoas falsas ou progresso inicial preenchido. Dado de demonstração é rotulado como demonstração.
- **No projeto SApólis**, esta skill só se aplica com aprovação explícita do usuário. Mesmo assim, mantêm-se a Lumiri, a identidade violeta e as regras de [docs/LEIA-PRIMEIRO.md](../../../docs/LEIA-PRIMEIRO.md).
