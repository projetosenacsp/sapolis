# Auditoria de design e movimento (05/12/2026)

Fases 1 a 4 do pedido "Auditoria e refinamento global".

**Situação em 05/12/2026:**
- os pacotes A, B, C e D foram aprovados e implementados (`ui/polish.css`, `ui/polish.js` e ajustes pontuais);
- o pacote E (minijogos, um a um) continua pendente;
- a documentação (pacote F) está em [visual-refinement](visual-refinement.md), [component-behavior](component-behavior.md), [interaction-patterns](interaction-patterns.md), [responsive-guidelines](responsive-guidelines.md) e [motion-system](motion-system.md).

## Como foi feita

| Fonte | O que foi visto |
|---|---|
| Código | `motion/motion.css`, `motion/motion.js`, `ilha/ilha.css`, `ilha/ilha.js`, as regras de animação do `index.html` (56 `@keyframes`), `lab/lab.css`, `ui/*.css` e as funções `award`, `reward`, `island` e `FX.res` |
| Capturas (Chrome sem interface, 390 px, claro e escuro) | Explorar inteiro, Biblioteca, Desafios, Perfil, Comunidade, ilha aberta em Avisos, etapa 1 da missão do Lab |
| Referência externa | O repositório `emilkowalski/skills` (licença MIT). Foram lidos o README e as skills `emil-design-eng` e `animate`. As skills não exigem instalação nem dependências, e nada foi instalado. |
| Documentos existentes | `motion-system.md`, `07-motion.md`, `16-premium-refinement.md`, `docs/research/sapolis-ux-audit.md` |

**Não verificado nesta rodada:**
- a sensação real do movimento em aparelho físico. O navegador sem interface não desenha os quadros intermediários, e as capturas rodam com movimento reduzido;
- o onboarding ao vivo, porque a captura recarrega a página;
- os 10 minijogos um a um. Só a etapa 1 do Lab foi vista;
- a câmera do Vision;
- tablet e desktop.

Tudo isso entra no plano como verificação própria.

## O que já está bom (PRESERVAR)

| Item | Por quê |
|---|---|
| Toque com mola (`motion.js`) | A compressão é proporcional ao tamanho (0,985 em cartões, 0,97 em botões e 0,9 em ícones), volta com mola e deixa de fora as peças dos jogos. Já segue o padrão de referência. |
| Cartão que se expande até a tela e troca de aba direcional | Dá continuidade espacial. Usa só `clip-path`, `translate` e opacidade. |
| `FX.res` (acerto e erro) | Som, vibração e efeito visual saem **na mesma chamada**, então já estão sincronizados. |
| Tokens `--spring` e `--spring-soft` | São curvas de mola reais em `linear()`, com alternativa para navegadores antigos. |
| Ilha: central de Recentes, Avisos, Música e Progresso | Estrutura clara, abas acessíveis e prioridade de abertura sensata. |
| Biblioteca: destaque e grade das Rotas | Arte forte e hierarquia boa. |
| Etapa do Lab (passo 1/6) | Tem uma ação principal clara (Confirmar), a Dica fica em segundo plano e há progresso no topo. |
| Premium | É honesto: o modal avisa que a contratação não existe no protótipo. |
| Modo escuro preto e violeta, Lumiri, ilustrações | Identidade preservada. |

## Diagnóstico

Prioridades:
- **P0** quebra algo visível;
- **P1** atrapalha o uso ou a leitura;
- **P2** acabamento.

O risco indica a chance de quebrar outra coisa ao corrigir.

### CORRIGIR

| # | Onde | Problema | Impacto | Melhoria | Prior. | Arquivos | Risco |
|---|---|---|---|---|---|---|---|
| C1 | Biblioteca › Rotas do ENEM | O destaque do filtro "Todas" não aparece na primeira abertura. `thumb(false)` mede o botão enquanto a aba ainda está escondida, então a largura fica 0. | Não se vê qual filtro está ativo. | Medir num `requestAnimationFrame` depois do `show()`, como já é feito na Comunidade (`segThumb`). | P0 | `ui/biblioteca.js` | Baixo |
| C2 | Comunidade › cartão do feed (390 px) | O nome do autor vira "C…". O selo "Perfil fictício", o botão Seguir (104 px) e o menu tomam a linha. | Não se sabe quem publicou. | Levar o selo para a linha do @usuário. O nome passa a ter prioridade de largura. | P0 | `ui/cvision.js`, `ui/cvision.css` | Baixo |
| C3 | Topo de todas as abas | O conteúdo rola por baixo da Ilha e do selo de ofensiva sem nenhuma separação. Títulos colidem com a ilha ("Mural da comunidade", "Revisão espaçada", "Linha do Tempo"). | A ilha parece um adesivo sobreposto, não parte do app. | Faixa de topo **sólida**, com um degradê curto do fundo para o transparente (sem desfoque). Ela só aparece depois de 8 px de rolagem, com opacidade em 200 ms. | P1 | `index.html` (`#top`), `ilha/ilha.css` | Médio (camadas, tutorial) |
| C4 | Explorar | Fundo `.blob` com `filter: blur(70px)` e animação infinita de 26 s. | Custo de GPU constante, que pesa em celular simples. Também contraria a regra "sem desfoque". | Trocar por `radial-gradient` estático. O visual fica quase idêntico e sem custo. | P1 | `index.html` | Baixo |
| C5 | Explorar › Continue de onde parou | O título é cortado com 8 letras ("Revolução …") porque o botão "Continuar lição" ocupa meia largura. | Não se lê o que vai continuar. | Trocar o botão por uma seta circular, já que o cartão inteiro é clicável, ou levar o botão para baixo do título. | P1 | `index.html` | Baixo |
| C6 | Explorar | Dois títulos seguidos começam com "Descubra São Paulo": a seção do Vision e "Descubra São Paulo em 7 Rotas", pedido em 04/12. Em 390 px o segundo quebra em "em 7 / Rotas". | Repetição e quebra feia. | Decisão sua. Veja a pergunta 3 no fim. | P1 | `index.html` | Baixo |
| C7 | Perfil › cartão de nível | "Level 1 •": o ponto fica solto, sem nada depois. | Parece um erro. | Remover o ponto. | P2 | `index.html` (linha 1430) | Baixo |
| C8 | Toast, passos, chips, abas | `transition: all` em 6 regras. | Anima propriedades sem querer e custa mais. | Listar as propriedades exatas. | P2 | `index.html` | Baixo |
| C9 | Hover | 51 regras `:hover`, só 13 dentro de `@media (hover:hover)`. Inclui o botão de privacidade que fiz em 04/12. | No celular o efeito "gruda" depois do toque. | Proteger o hover com `@media (hover:hover) and (pointer:fine)`. | P2 | vários CSS | Baixo |

### SIMPLIFICAR

| # | Onde | Problema | Melhoria | Prior. | Risco |
|---|---|---|---|---|---|
| S1 | Explorar | 11 seções e cerca de 20 botões de ação. "Matemática 67%" aparece 3 vezes: em Continue, em Rotas e no destaque da Biblioteca. "Para você" tem um item só. | Nova ordem: Carrossel → Continue → Descubra São Paulo (Vision e mural) → 7 Rotas → Missões → São Paulo em Movimento → Trilhas → Premium. Duas mudanças: "Para você" vira um item de "Continue", e o cartão de nível vira uma linha compacta dentro de "Continue". O XP continua no Perfil e na Ilha. | P1 | Médio (testes procuram seções) |
| S2 | Desafios | Os jogos aparecem 3 vezes: no destaque, em "Acesso rápido" e em "Todas as missões". O controle "Temporizador" é o primeiro elemento da aba. | Tirar "Acesso rápido", porque o destaque já faz esse papel. O temporizador vai para o cartão do Desafio Relâmpago, que é o único jogo que usa. | P1 | Médio |
| S3 | Comunidade | Quatro faixas de controle antes da primeira publicação: abas internas, busca com sino e criar, atalhos e filtros. São cerca de 230 px. | Juntar os atalhos (Salvas, Meu perfil, Mapa) à linha da busca como ícones, ou levá-los para dentro de "Meu perfil". | P1 | Médio (os atalhos foram pedidos em 04/12) |
| S4 | Cartão do feed | Três rótulos em caixa-alta no mesmo cartão: LUGAR, RELATO (EXEMPLO) e INFORMAÇÃO VERIFICADA. | Manter o selo de exemplo, que é obrigatório, e o bloco verificado. "LUGAR" vira ícone no chip do lugar. | P2 | Baixo |
| S5 | Perfil › Minha jornada | Três botões secundários iguais empilhados: Editar preferências, Rever apresentação e Rever tutorial. | Uma lista de linhas com ícone e seta, como as do "Como funciona e privacidade". | P2 | Baixo |
| S6 | Animações contínuas | 24 animações infinitas no código. No Explorar parado, várias rodam juntas: ilha (`gemb`), Lumiri (`bob`), fundo (`drift`), brilho de botão (`hglow`+`hshine`) e, nas capas de lição, zoom lento (`lkb`) mais brilho (`lsh`). | Regra: **no máximo um movimento ambiente por tela**. O resto toca uma vez e para. A ilha e a Lumiri ficam, porque são a identidade. Os brilhos de botão tocam uma vez quando o botão entra na tela. | P1 | Baixo |
| S7 | Ilha › alerta de aviso | Três piscadas com brilho ×1,9 e escala 1,18, depois um halo pulsando sem fim até a pessoa abrir. | Contraria "surgir suavemente sem interromper a leitura". Passa a ser um pulso único e discreto (escala 1,06) e um ponto rosa fixo. O halo para depois de cerca de 10 s. | P1 | Baixo |

### REFINAR (movimento)

Os valores de referência vêm da skill de Emil Kowalski.

| Antes | Depois | Por quê |
|---|---|---|
| Transição da ilha definida 3 vezes: `index.html` 0,6 s, `ilha.css` 0,3 s e `motion.css` 380 ms | Uma definição só, em `motion.css` | A regra que vale depende da ordem de carregamento. Quem ajusta uma acha que ajustou todas. |
| Entradas e saídas com a mesma duração | Saída ≈ 75% da entrada (token `--t-exit`) | O sistema responde rápido. O que sai não deve prender o olhar. |
| Não há curva "ease-out forte" nos tokens | `--ease-out: cubic-bezier(.23,1,.32,1)` e `--ease-in-out: cubic-bezier(.77,0,.175,1)` | Para entradas, saídas e movimentos na tela que não pedem mola. |
| Fechar história da Biblioteca: `ease-in` 200 ms | `--ease-out` 160 ms | `ease-in` começa devagar e parece travado. |
| Indicador da barra inferior: mola de 420 ms | 340 ms | A troca de aba é a ação mais frequente do app. |
| XP: a ilha já conta o ganho e já anuncia o nível novo (`audio/sons.js`), mas os números da página (`.xpv`) saltavam | Os números da página contam do valor antigo ao novo em 620 ms, com a mesma curva da ilha | Causalidade: a recompensa e o número mudam juntos. *Correção: na versão inicial desta auditoria eu disse que o nível chegava só 3,7 s depois. Esse atraso vale apenas para o registro em Avisos. A ilha já mostra o nível novo na hora.* |
| Brilho de botão em laço (`hglow`/`hshine`, 2,8 s, sem fim) | Toca uma vez ao entrar na tela | Movimento repetido perde o sentido e cansa. |
| Fundo `drift` com desfoque animado | Degradê estático | Decoração sem função não deve custar processamento. |

**Não mudar:** a compressão do toque, a expansão de cartão até a tela, a troca de aba direcional e a sincronia som + visual de `FX.res`. Todos já seguem a referência.

## Tokens propostos

São um complemento ao `motion-system.md`. Nada é substituído.

| Token | Valor | Uso |
|---|---|---|
| `--t-tap` | 130 ms (já existe) | Resposta ao toque |
| `--t-ui` | 200 ms (já existe) | Ícones, botões, cores |
| `--t-tab` | 280 ms (já existe) | Troca de aba |
| `--t-card` | 320 ms (já existe) | Cartões, folhas, pop-ups |
| `--t-island` | 380 ms (já existe) | Ilha |
| `--t-exit` | **novo**, 0,75 × a entrada | Saídas |
| `--ease-out` | **novo**, `cubic-bezier(.23,1,.32,1)` | Entradas e saídas sem mola |
| `--ease-in-out` | **novo**, `cubic-bezier(.77,0,.175,1)` | Movimento na tela sem mola |
| `--spring`, `--spring-soft` | já existem | Forma, posição, ilha |

**Regras novas:**
1. No máximo um laço ambiente por tela.
2. Hover só em dispositivos com mouse.
3. Nunca `transition: all`.
4. Animação nunca bloqueia o toque.

## Plano priorizado (Fase 4)

| Pacote | Conteúdo | Tipo de mudança | Precisa de aprovação? |
|---|---|---|---|
| **A · Correções** | C1, C2, C4, C5, C7, C8, C9 | Pontual, sem mudar o layout | Não exige, mas aguarda o seu "ok" geral |
| **B · Motion** | Tokens novos, ilha consolidada, saídas mais rápidas, XP sincronizado, laços reduzidos (S6), alerta discreto (S7), indicador em 340 ms | Movimento | Sim |
| **C · Topo integrado** | C3: faixa sólida no topo ao rolar | Visual, afeta todas as abas | Sim |
| **D · Organização** | S1 (Explorar), S2 (Desafios), S3 (Comunidade), S4 e S5 | Estrutural | Sim, uma por uma |
| **E · Minijogos** | Auditoria jogo a jogo: toque, encaixe, erro, recompensa e conclusão, sem mexer nas regras | Rodada própria | Sim |
| **F · Documentação** | `motion-system.md` atualizado, mais `visual-refinement.md`, `component-behavior.md`, `interaction-patterns.md` e `responsive-guidelines.md`, sem repetir o que já existe nos capítulos 00–16 | Docs | Depois da implementação |

Depois de cada pacote:
- rodar a bateria do Lab (311 verificações) e a completa (48);
- tirar capturas em 320, 390 e 768 px, nos modos claro e escuro;
- conferir com movimento reduzido.

O que depende de aparelho real fica registrado como "não testado".
