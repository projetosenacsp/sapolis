# Estúdio de Missões

## Objetivo
Permitir que o professor, ou um estudante criando missão para amigos, transforme um material em uma missão interativa sem programar.

## Fluxo

1. **Início**
   - Título: "Transforme sua aula em uma experiência."
   - Subtítulo: "Envie seu material e crie atividades interativas."
   - Botões: **Adicionar material** e **Criar manualmente**.
   - Lumiri observando cartões.
2. **Material**
   - Área de arrastar e soltar no computador, ou seletor de arquivo no celular.
   - Também aceita **colar texto**.
   - Formatos iniciais: **PDF, PPTX e texto**.
   - Limite proposto: 20 MB.
3. **Leitura**
   - Mostra o cartão do arquivo com nome, tamanho e número de páginas ou slides.
   - A barra de progresso acompanha **a leitura real**, página por página.
   - Botão Cancelar.
   - Ao terminar, mostra uma prévia do texto extraído por página ou slide.
4. **Configuração**
   - Perguntas em cartões pequenos, uma escolha por vez:
     - **Objetivo:** compreender, revisar, resolver problemas, trabalhar em equipe, preparar para avaliação.
     - **Participação:** individual, em equipe ou misto.
     - **Ritmo:** ao vivo ou no próprio ritmo.
   - Por último: disciplina, dificuldade e duração, com valores já preenchidos.
5. **Sugestões**
   - Com IA: veja [ai-content-pipeline.md](ai-content-pipeline.md).
   - Sem IA: o professor escolhe as mecânicas e preenche manualmente, com trechos do material à mão para copiar.
6. **Revisão e edição**
   - As etapas formam uma pequena trilha que pode ser reordenada, com setas acessíveis além de arrastar.
   - Cada etapa pode ser editada, removida ou ter o formato trocado. É possível ajustar dificuldade e adicionar explicação.
   - Cada etapa mostra a origem: "slide 4" ou "conteúdo complementar".
7. **Prévia** como estudante.
8. **Aprovar e publicar**, que exige backend. Sem backend: **Salvar rascunho neste aparelho** e **Testar missão**.

## O que é real em cada fase

| Recurso | Sem backend (Fase 3) | Com backend e IA (Fases 5 e 6) |
|---|---|---|
| Ler PDF | **Real, no navegador**, com pdf.js (só texto; PDF escaneado não tem texto e isso é avisado) | Igual, ou no servidor |
| Ler PPTX | **Real, no navegador**, com JSZip lendo o XML dos slides (texto e títulos) | Igual, mais imagens |
| Gráficos e imagens do material | Não interpretados; isso é avisado | IA com visão, marcando "interpretação incerta" quando for o caso |
| Sugerir atividades | **Não disponível**; o botão explica o motivo | IA gera um rascunho estruturado |
| Editor manual | Real | Real |
| Rascunho | `localStorage` deste aparelho | Banco de dados |
| Publicar para a turma | Indisponível, com aviso | Real, com permissões |

## Erros tratados
- Formato inválido: "Envie PDF, PPTX ou cole o texto."
- Arquivo grande demais.
- PDF sem texto: "Parece uma imagem escaneada; ainda não lemos esse tipo."
- Conteúdo insuficiente (menos de cerca de 150 palavras).
- Falha de leitura: tentar de novo.
- Leitura cancelada.

## Microcopy
- "Adicionar material"
- "Lendo slide 3 de 12"
- "Pronto! Encontramos 12 slides."
- "Escolha o objetivo"
- "Salvar rascunho"
- "Testar missão"
