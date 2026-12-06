# Comportamento dos componentes (05/12/2026)

Como cada componente reage. Os valores de tempo e as curvas estão em [motion-system](motion-system.md), e a anatomia visual em [05-components](05-components.md).

| Componente | Repouso | Toque / clique | Teclado | Movimento reduzido |
|---|---|---|---|---|
| Botão e cartão clicável | Sombra própria | Comprime pelo tamanho (0,985 a 0,9) e volta com mola (`motion.js`). Nada de `:active` extra. | Pulso curto com Enter/Espaço | Sem compressão |
| Seta de "Continue" (`.cgo`) | Círculo. Violeta no primeiro item, neutro nos outros | O cartão inteiro comprime | Foco no cartão | Estática |
| Linha de lista (`.jrow`, `.vhow-b`) | Ícone, texto e seta | Comprime com o toque genérico. Com mouse, a seta avança 3 px. | Contorno de foco | Sem deslocamento |
| Filtro com indicador (Biblioteca, Comunidade) | Indicador medido sob o item ativo | O indicador desliza até o novo item | ← → Home End | Troca sem deslizar |
| Ilha | Losango vivo (`gemb`) | Abre com mola (380 ms) e recolhe em 300 ms | Esc recolhe; ← → nas abas | Sem molas |
| Alerta da ilha | Um pulso (escala 1,06), halo por ~9 s e depois só o ponto rosa | Abre em Avisos | — | Anel fixo |
| Toast | Entra em 200/320 ms | — | — | Sem deslize |
| Modal | Fundo escuro sólido (72%), sem desfoque | Fecha em 160 ms | Esc, foco preso | Sem escala |
| XP | A ilha conta de 0 até o ganho, e os números da página contam do valor antigo ao novo (620 ms, mesma curva) | — | — | Valor final direto |
| Faixa do topo | Invisível no topo da página | Aparece (200 ms) depois de 8 px de rolagem | — | Aparece sem transição |

## Carrossel do Explorar

Veja [carousel-motion](carousel-motion.md).

## Destaques do Conhecimento (Biblioteca)

| Parte | Comportamento |
|---|---|
| Círculo | Story de 70 px: anel em degradê com as cores da própria área (`--a`/`--b`), um respiro na cor do fundo e a arte da área (ampliada 1,16, com um brilho suave no topo). Cada estado muda o anel: novo e não visto = degradê cheio com o selo "Novo"; já visto = degradê suave; em andamento = arco de progresso; concluído = anel cheio com ✓. A área mostrada no cartão principal ganha um segundo contorno violeta e o nome em violeta. Sem vidro nem desfoque. |
| Toque e hover | Compressão do `motion.js`. Com mouse ou no toque, a arte se aproxima de 1,16 para 1,24 (transição de transform). Com movimento reduzido, nada cresce. |
| Faixa | Rolagem horizontal com encaixe, degradê de 28 px na borda direita indicando que há mais, sem avanço automático |
| Abrir | O toque comprime o círculo (`motion.js`). A arte cresce até 1,08 e a prévia nasce de um recorte circular a partir dele (380 ms, `--ease-out`). O texto entra 120 ms depois. |
| Telas | 2 a 4, só com conteúdo real da rota: Descobrir (`nar`, `d`), Compreender (`c`, cápsulas), Praticar (1ª questão da lição, sem XP) e Continuar (itens, progresso, "Explorar/Continuar/Revisar <área>"). A História, sem esses campos, tem 2 telas. |
| Navegar | Deslizar, tocar (borda esquerda volta, o resto avança), ← →, ou os botões Voltar/Avançar sempre visíveis. Depois da última tela vem a próxima área. Nada avança sozinho. Numa pergunta sem resposta, tocar não avança. |
| Trocar tela | O conteúdo desliza 24 px no sentido da navegação (260 ms). O fundo só troca quando muda de área. |
| Fechar | ✕, Esc ou deslizar para baixo. O recorte volta para o círculo de origem (260 ms). O foco volta para o círculo e a rolagem não muda. |
| Cartão principal | Ao fechar, passa a mostrar a área vista, com troca suave da imagem e do texto (320 ms, escalonado). "Voltar para a recomendação" restaura a recomendação. Ao sair da Biblioteca, a recomendação volta a valer. O progresso não muda. |
| Movimento reduzido | Abre e fecha sem recorte, troca sem deslizar e a arte não cresce |

## Hora de revisar e Para descobrir (Explorar)

Arquivos: `ui/revisao.js` e `ui/revisao.css`. Ficam logo depois de "Continue de onde parou", cada uma com o próprio título.

| Seção | Conteúdo | Origem do dado |
|---|---|---|
| Continue de onde parou | O que já foi iniciado | Lição da História e a rota com maior progresso em andamento |
| Hora de revisar | O que foi estudado e precisa de reforço | `S.rev`: questões erradas nas lições (`addRev`). Os itens de "hoje" vêm primeiro. |
| Para descobrir | Conteúdos novos | Disciplinas priorizadas no onboarding, objetivo de redação, nível "difícil". Sem nenhum desses, a rota de menor progresso. |

- **Sem duplicar:** "Para descobrir" não repete a rota do "Continue" nem uma rota que já tem revisão pendente.
- **Linha (64 px):**
  - ícone de 40 px no tom da disciplina (traço do Lucide com preenchimento leve);
  - título em uma linha;
  - "Disciplina · quando revisar" ou "Lugar · progresso";
  - etiqueta com o motivo real ("Hoje", "Sua escolha", "Seu objetivo", "Seu nível", "Menor progresso");
  - seta.
- **Ícones:** por tema quando o texto permite (cidadania: pessoas; cronologia: relógio). Nos outros casos, por disciplina (Matemática: formas; Biologia: broto; Física: átomo; Química: frasco; Geografia: globo; Português: livro; Redação: caneta; História: instituição). O raio ficou só no Desafio relâmpago.
- **Até 3 revisões visíveis:** "Ver todas" aparece só quando há mais.
- **Concluir (✓, 44 px):**
  1. o ícone vira um check violeta e o texto passa a "Revisado agora";
  2. "Desfazer" fica disponível por 2,8 s;
  3. depois a linha recolhe (`grid-template-rows`, 260 ms) e a próxima entra com um leve deslize.
  O item sai de `S.rev`, então o Perfil acompanha. Não vale XP, porque a marcação é declarada pelo estudante.
- **Toque:** compressão do `motion.js`, e o ícone cresce para 1,06.
- **Movimento reduzido:** tudo acontece sem transição.

## Deslize para jogar (Missões pela Cidade)

Arquivos: `ui/missoes.js` (`slideHint` e `wireSlide`) e `ui/missoes.css`.

| Parte | Comportamento |
|---|---|
| Dica de gesto | Uma linha do tempo de 1,5 s. O botão treme ±3 px, desliza 56 px e volta com uma pequena passagem (−3 px). O preenchimento acompanha por recorte, o texto escorrega 6 px e perde 35% da opacidade, um brilho passa uma vez pelo texto e as setas ››› acendem em sequência. |
| Quando | 0,9 s depois de abrir a aba. Depois, com o estudante parado, aos 8 s e aos 14 s. No máximo 3 por visita. Qualquer toque, tecla, roda ou rolagem reinicia a contagem. Quem já deslizou alguma vez não vê a dica ao abrir, só se ficar parado. |
| Não roda | Com movimento reduzido, modal, tutorial ou ilha aberta, aba oculta, slider com menos de 60% visível, durante um arrasto ou depois de concluído |
| Tocar durante a dica | Ela para onde está e o dedo agarra o botão dali, sem salto |
| Arrasto | 1:1 com o dedo. O botão cresce para 1,06 e o trilho clareia. A partir de 82% fica "pronto": play verde, borda violeta e vibração curta, se ativada. Soltar no meio volta com mola leve. |
| Sem gesto | Enter, Espaço ou → no botão iniciam direto. O nome acessível explica o gesto. |
| Desempenho | Só `transform` (`translate`, `scale`), `opacity` e `clip-path`. O preenchimento não anima `width`. |

### Seletor de jogos no card (acesso rápido)

O card tem duas camadas de ação, em áreas separadas:

| Ação | Área | Gesto | Pista visual |
|---|---|---|---|
| Entrar no jogo | Trilho "Deslize para jogar" | Arrastar o botão até o fim (ou Enter) | Dica de gesto e setas ››› |
| Trocar de jogo | Bloco da capa e do título | Arrastar para os lados, ou as setas ‹ › (44 px) e ← → | Pontos com o jogo ativo, cursor de "agarrar" e uma espiada lateral na primeira vez |

- **Último jogo:** `S.lastGame`, salvo sempre que um jogo é aberto, por qualquer caminho. Cada visita à aba volta a ele.
- **Etiqueta:**
  - "Último jogo" é o padrão;
  - "Sugestão para começar" aparece no primeiro acesso: o jogo em andamento ou o primeiro não concluído;
  - "Jogo N de 5" aparece durante a navegação.
- **Progresso:** o mesmo dado dos cartões da lista ("1/3 lugares", "0/2 rodadas", "Concluído", "Novo").
- **Gesto na capa:**
  - a capa encolhe para 0,95 ao toque;
  - o eixo é decidido em 8 px, e na vertical a página rola;
  - o conteúdo segue o dedo a 80% e fica mais transparente;
  - troca com 22% da largura ou com arremesso acima de 0,35 px/ms;
  - se não troca, volta com uma pequena passagem;
  - a navegação é circular.
- **Troca:**
  - o conteúdo sai no sentido do gesto (130 ms) e o novo entra do outro lado (280 ms);
  - a capa cresce de 0,9 para 1 com leve elasticidade;
  - o fundo faz *crossfade* (380 ms) entre camadas, sem animar o degradê;
  - pontos, cor do trilho e nome acessível do botão são atualizados, e um anúncio sai para leitores de tela.
- **Atmosfera por jogo:**

  | Jogo | Fundo | Destaque | Motivo |
  |---|---|---|---|
  | Quebra-cabeça | Violeta profundo | `#8B5CF6` | Peças |
  | Conecte | Índigo | `#818CF8` | Pontos ligados |
  | Linha do Tempo | Magenta | `#E879F9` | Marcos em sequência |
  | Investigação | Azul analítico | `#38BDF8` | Barras e linha de tendência |
  | Relâmpago | Violeta | `#F59E0B` | Raio e traços de velocidade |

  O motivo fica atrás do texto com opacidade de 9%.
- **Altura fixa:** a descrição tem 2 linhas reservadas, então trocar de jogo não empurra o trilho.
- **Movimento reduzido:** a troca é imediata, sem deslizar, sem *crossfade* e sem espiada.

## Critérios de aceitação

- Nenhum componente tem dois "apertos" ao mesmo tempo, como o `:active` do CSS somado ao `motion.js`.
- Nenhuma animação bloqueia o toque seguinte.
- Com movimento reduzido, todo estado final fica visível sem depender de animação.
