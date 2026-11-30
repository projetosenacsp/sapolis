# Análise: design do Duolingo

As fontes estão em [references-and-sources.md](references-and-sources.md). Marcas usadas: **[Fato]**, **[Inferência]**, **[Proposta]**.

## O que foi observado

### Redesign das abas principais (2026)
- **[Fato]** O objetivo declarado foi deixar as abas "mais limpas, claras e coesas". Os problemas citados foram tamanhos de cabeçalho variados, hierarquia tipográfica fraca e espaçamento inconsistente.
- **[Fato]** O time testou quatro direções: cabeçalhos sólidos, gradientes suaves, cards modulares e flat minimalista com muito espaço em branco.
- **[Fato]** Princípio declarado: consistência precisa servir a um propósito, e simplicidade não pode custar clareza. Arte em todo cabeçalho foi considerada "forçada" quando não comunica nada.
- **[Fato]** O resultado foi:
  - tamanhos de cabeçalho por nível de importância da aba;
  - poucos estilos de texto;
  - espaço em branco no lugar de containers.
- **[Fato]** A qualidade foi garantida com autorrevisão usando sobreposições de design e com uso interno em vários idiomas e aparelhos.
- **[Fato]** O artigo relata "maior engajamento", sem números.

### Widget (2023)
- **[Fato]** O widget precisa levar a uma ação, não só exibir informação. Ficaram apenas duas informações: a ofensiva e se a lição do dia foi feita.
- **[Fato]** O humor do mascote muda conforme o estado da ofensiva. Foram planejadas cerca de 25 ilustrações extras.
- **[Fato, número declarado pelo Duolingo]** "Metade" dos usuários com o widget instalado tem ofensiva de pelo menos 6 meses.
- **[Fato]** As instalações subiram com uma divulgação dentro do app, mostrada logo após a lição e com animação explicativa.

### Duologues (2024)
- **[Fato]** Os pilares citados para a excelência em design são ofício, estratégia e resiliência.
- **[Fato]** Microinterações, texto e som são apontados como os lugares onde a personalidade do produto aparece.

## Inferências para o SApólis
- **[Inferência]** O efeito vem de **poucas informações por superfície** e de o mascote **reagir a um estado real** do estudante. Não vem de enfeite.
- **[Inferência]** Arte decorativa em todo lugar enfraquece a hierarquia. O SApólis hoje tem arte em quase todos os cards.

## Propostas originais (sem copiar o Duolingo)
- **[Proposta]** As expressões da Lumiri passam a refletir estados reais: ofensiva em risco, lição concluída, erro e retorno após dias sem acessar. Hoje é a mesma imagem com animações diferentes (veja a auditoria).
- **[Proposta]** Uma escala de cabeçalho com 3 níveis, um por tipo de tela: aba, detalhe e atividade. Detalhes em [03-typography.md](../design-system/03-typography.md).
- **[Proposta]** Depois da lição, mostrar uma única ação sugerida. Isso já existe em "Continue praticando" e deve ser preservado.

## O que NÃO fazer
- Não usar verde como cor principal.
- Não usar coruja nem trilha vertical em zigue-zague.
- Não usar fonte arredondada parecida com a do Duolingo.
- Não usar culpa como mecânica de retenção, por exemplo "a Lumiri está triste com você".
