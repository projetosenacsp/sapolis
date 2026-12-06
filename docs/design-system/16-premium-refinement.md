# 16 · Refinamento premium (03/12/2026)

Referências de **composição** (não de identidade): telas de benefícios de um app bancário, com carrossel de cartões ilustrados, grades e barra flutuante. Nada foi copiado: as artes, a marca, a Lumiri, os textos e as funções continuam sendo da SApólis.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `ui/noir.css` | Modo escuro "Preto e violeta". Carregado por último. Vale só para `html.dark:not(.mono)`. |
| `ui/carrossel.css` e `ui/carrossel.js` | Carrossel principal do Explorar. |
| `ui/vivo.css` e `ui/vivo.js` | Barra inferior, contador de avisos da ilha, carrossel compacto de minijogos, estados dos cartões, encaixe das 7 Rotas. |
| `motion/motion.js` | Duas linhas: o toque e a expansão de tela usam o cartão inteiro do carrossel. |

**Como reverter:** basta remover o `<link>` ou o `<script>` correspondente no `index.html`. As camadas antigas de `.dark` não foram apagadas.

## 1. Modo escuro "Preto e violeta"

| Token | Valor | Uso |
|---|---|---|
| Fundo | `#09080D` | Tela inteira, sólido |
| Superfície | `#15131B` | Cartões (`.glass`) |
| Elevada | `#211B2C` | Chips, botões secundários, ícones em hexágono, balões |
| Borda | `#302B39` | Bordas discretas |
| Roxo principal | `#7938EB` | Botão principal, aba ativa, interruptores |
| Violeta vibrante | `#985BFF` | Seleção, pontos do carrossel, foco |
| Lilás de destaque | `#C4A3FF` | Ícones, XP, textos de destaque |
| Texto | `#F8F7FC` | Texto principal |
| Texto secundário | `#A9A5B3` | Legendas |
| Ícone inativo | `#8E8A99` | Barra inferior |

**Contraste (WCAG):**

| Combinação | Contraste |
|---|---|
| Texto sobre a superfície | ≈ 17:1 |
| Texto secundário sobre a superfície | ≈ 7,8:1 |
| Branco sobre `#7938EB` | ≈ 5,9:1 |
| Ícone inativo sobre a barra | ≈ 5,3:1 |

**Regras:**
- Sem degradê roxo no fundo, sem transparência e sem `backdrop-filter`. As superfícies que eram translúcidas (barra, toast, balões, botões do Vision) ficaram sólidas.
- Capas e ilustrações não mudam.
- Onboarding: o fundo fica preto, e as ilustrações e halos de cada tela continuam iguais.
- A opção de tema passou a se chamar "Preto e violeta" (antes "Roxo original"). O tema "Preto e branco" e o claro não mudam.

## 2. Carrossel principal (Explorar)

**Cartões (sempre com dados reais):**

| Ordem | Cartão | Conteúdo |
|---|---|---|
| 1 | Lumiri | O destaque de antes, com a mensagem manuscrita e o botão Explorar |
| 2 | Rota | A que está em andamento ("Continue sua jornada"). Sem rota em andamento, a priorizada nas preferências ("Recomendada para você"). Progresso real. |
| 3 | Laboratório de Missões | A missão do Lab, marcada **"demonstração"**. Progresso pela mesma regra do Lab. |
| 4 | SApólis Vision | Ilustração da cidade + Lumiri. Abre o mapa. |
| 5 | Desafio relâmpago | Rodadas concluídas reais |

**Composição:**
- O cartão ativo fica no centro, com as pontas do anterior e do próximo nas laterais.
- Os cartões laterais aparecem em escala 0,94, que varia continuamente com a posição.
- Cada cartão tem selo, título, descrição, progresso (quando existe) e um botão principal. A área de toque do botão cobre o cartão inteiro.

**Gestos e navegação:**
- **Celular:** rolagem nativa com encaixe (`scroll-snap`). A inércia é a do sistema. A rolagem vertical não é bloqueada (`touch-action: pan-x pan-y`).
- **Computador:** arrastar com o mouse, com borda elástica e retorno com mola. Setas aparecem só com mouse. Teclado: ← → Home End.
- **Indicador:** pontos clicáveis, com o ativo alongado e em violeta.
- **Movimento reduzido:** sem escala nem animação, com rolagem instantânea.

## 3. Barra inferior e ícones

- As **5 abas foram mantidas**, por decisão da equipe. O indicador violeta já deslizava com mola, e a barra não salta.
- O ícone comprime ao toque (0,84) e volta com mola. No computador, o ícone inativo escurece ao passar o mouse.
- **Avisos:** a ilha mostra um número discreto no indicador quando há 2 ou mais avisos novos. Com 1 aviso, continua só o ponto.
- O piscar 3× seguido do halo continua como a equipe pediu antes, até o aviso ser visto.

## 4. Cartões e carrosséis compactos

- **"Missões e desafios":** virou um carrossel compacto com os 5 minijogos reais e um cartão "Ver todas as missões". Cada minijogo mostra o estado:
  - **Disponível:** ícone de play.
  - **Em andamento:** barra e contagem.
  - **Concluído:** check e texto em violeta.
- **7 Rotas:** encaixe ao deslizar, e selo "Concluída" quando a rota chega a 100%.
- **"Continue de onde parou":** os cartões passavam da margem direita. Corrigido.
- **Bloqueado:** as conquistas já mostram cadeado (não só opacidade), e o Premium mostra cadeado e texto.

## Testes automatizados (roteiro do Lab)

**Modo escuro:**
- O fundo é `#09080D` sem degradê.
- Os cartões são `#15131B` sem desfoque.
- A aba ativa e o botão principal são violeta.
- A barra é sólida.
- O "Preto e branco" e o claro não mudam.

**Carrossel:**
- Tem 5 cartões, e os 4 últimos são só conteúdo real.
- A rota mostra o progresso real.
- As pontas laterais aparecem.
- Pontos, teclado (→ e Home) e toque no ponto levam ao cartão certo.
- A rolagem vertical é preservada e as setas têm nome acessível.
- O toque comprime o cartão inteiro.
- Os cartões do relâmpago e do Lab abrem o destino certo.

**Carrossel compacto:**
- Mostra 5 minijogos e "ver todas", com a ponta do próximo cartão visível.
- Os três estados aparecem certos.
- "Ver todas" abre a aba Desafios.

**Outros:**
- As 7 Rotas encaixam ao deslizar.
- "Continue de onde parou" fica dentro da margem.
- O número da ilha aparece com 2 ou mais avisos novos.

## Pendências honestas

- **Aparelhos reais:** inércia, encaixe e borda elástica dependem do sistema. Testar em Android intermediário e iOS.
- **Reação da Lumiri ao concluir:** a celebração e o XP já existem. Uma reação dedicada da Lumiri não foi criada.
- **Contraste do texto sobre as capas:** foi garantido com a sombra escura na base do cartão, mas a verificação foi visual, não medida pixel a pixel.

## 5. Missões pela Cidade com cara de jogo (`ui/missoes.css`, `ui/missoes.js`)

A renderização da aba Desafios (`rDes`) foi substituída. A barra inferior do app não muda.

**Ordem na tela:**
1. **Título e temporizador**, como antes.
2. **Destaque "Lumiri apresenta"** (teste visual). A Lumiri sai pela borda de cima do cartão. O cartão mostra o jogo selecionado (capa com play, nome, mecânica e status real) e o controle **"Deslize para jogar"**:
   - arrastado até o fim (ou além de 82%), ele se completa e abre o jogo;
   - solto antes, volta com mola;
   - um toque sem arrastar mostra o gesto;
   - Enter, Espaço ou → no teclado iniciam o jogo direto.
3. **Acesso rápido:** fileira deslizante com as capas dos 5 jogos. Tocar leva o jogo ao destaque, com troca animada da prévia. É complementar: não substitui a barra do app.
4. **Todas as missões:** os cartões de antes, agora com:
   - mini prévia animada da mecânica (peças trocando, linha ligando, marcos subindo, barras do gráfico, cronômetro). Anima uma vez ao aparecer e de novo ao passar o mouse ou focar;
   - botão play circular;
   - status real.

   O botão translúcido com desfoque saiu.

**Testes automatizados:**
- a ordem dos blocos;
- a barra do app intacta;
- a Lumiri presente;
- 5 cartões com prévia e play;
- nenhum desfoque na aba;
- o status real;
- o acesso rápido troca o destaque;
- o deslize curto volta;
- o deslize até o fim e o teclado abrem o jogo certo;
- o cartão abre o jogo;
- o temporizador funciona;
- a prévia anima ao passar o mouse.
