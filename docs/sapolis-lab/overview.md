# SApólis Lab: visão geral e diagnóstico

**Escopo:** apenas a aba **Comunidade**. Fora do escopo:
- navegação inferior;
- primeiro acesso (Apresentação → Preferências → Tutorial → Plataforma);
- Biblioteca;
- Vision;
- jogos existentes;
- outras abas.

## Conceito

**Transformar conteúdo em experiência.** Professores e estudantes criam missões a partir de materiais próprios e as resolvem sozinhos ou em equipe. O raciocínio vale mais que a velocidade.

A Comunidade fica com três áreas, num controle segmentado dentro da própria aba, sem aba nova:

| Área | O que tem |
|---|---|
| **Missões** | Próxima missão, criar missão, entrar com código, missões disponíveis e em andamento |
| **Equipes** | Equipes do estudante, missões cooperativas, Mosaico do Conhecimento |
| **Evolução** | Progresso individual, domínio de conteúdos, conquistas e o ranking atual, que perde destaque mas continua |

## Diagnóstico da Comunidade atual (`rCom`, `index.html` ~linha 1502)

| Item | Estado | Problema |
|---|---|---|
| Pódio + lista | Funciona, com animação e som | É o único conteúdo da aba. A tela parece vazia e passiva. |
| Dados do ranking | `FR` = Bruno, Beatriz, Caio, Júlia (fixos) + estudante com `S.wk` | Fictícios. O aviso "Ranking de demonstração" é pequeno e fica no fim. |
| Nome do estudante | "Mariana" fixo, exibido como "Você" | Personalização falsa (D4 da auditoria) |
| Avatares | Inicial do nome num hexágono | Sem ilustração |
| CTA "Ganhar XP" | Leva a Desafios | Funciona |
| Notificação "Bruno ganhou 40 XP" | Aparece após 16 s | Função falsa (D2 da auditoria) |
| Colaboração, criação, salas | Não existem | — |

**O que preservar:**
- o visual e as animações do pódio (`FX.play('podium')`, `FX.burst`);
- o XP semanal real `S.wk`;
- o botão "Ganhar XP".

## Referências estudadas

Todas as informações vêm das páginas públicas, lidas em 29/11/2026.

### Nearpod
Fonte: https://nearpod.com/how-nearpod-works
- **[Fato]** Professores enviam PowerPoint, Google Slides, PDF e vídeos.
- **[Fato]** Há três modos: ao vivo conduzido pelo professor, no ritmo do aluno e projetado para a turma.
- **[Fato]** Oferece mais de 20 tipos de atividade formativa: desenhar, enquete, arrastar e soltar, resposta aberta e simulações.
- **[Fato]** O professor vê relatórios depois da sessão e dados em tempo real.

### Genially
Fontes: https://genially.com/ e https://genially.com/education/
- **[Fato]** Importa PDF, PowerPoint e Google Slides.
- **[Fato]** Oferece:
  - áreas clicáveis com pop-ups;
  - narrativas com escolhas ("escolha sua aventura");
  - linhas do tempo, escape room, cenários e flashcards.
- **[Fato]** Tem IA que gera perguntas e jogos a partir de um comando de texto.
- **[Fato]** Acompanha visualizações, interações, respostas e progresso.

### Brilliant e Duolingo
Ver [docs/research](../research/) e a skill `estilo-duolingo`.

### Dribbble
Os dois shots foram enviados pelo usuário como imagem. O que se observa neles:
- cartões lilás-claros com bordas suaves;
- bloco de cabeçalho violeta sólido;
- pílulas de estatística (selo, ofensiva, estrelas);
- cartão "matéria de hoje" com progresso;
- cartões de desafio com botão escuro "Start";
- ranking com controle segmentado (Semana, Amigos, Turmas) sobre violeta;
- avatares ilustrados e pódio em blocos;
- grade de categorias com ilustração em tons pastel.

Use essas referências para **composição e acabamento**. Não copie telas nem ilustrações.

**Como a SApólis se diferencia:**
- O professor transforma o **próprio material** em missão, e a IA só sugere. O professor aprova tudo.
- As missões são **cooperativas de verdade**, com o Mosaico do Conhecimento.
- O conteúdo do ENEM parte de **lugares de São Paulo**, com a Lumiri como guia.

## Documentos desta pasta

| Arquivo | Assunto |
|---|---|
| [community-ux.md](community-ux.md) | Telas e composição da Comunidade |
| [mission-creator.md](mission-creator.md) | Estúdio de Missões |
| [ai-content-pipeline.md](ai-content-pipeline.md) | Pipeline de IA |
| [activity-types.md](activity-types.md) | As 8 mecânicas |
| [collaborative-missions.md](collaborative-missions.md) | Equipes, salas e Mosaico |
| [teacher-dashboard.md](teacher-dashboard.md) | Painel do professor |
| [motion-design.md](motion-design.md) | Animações |
| [privacy-and-permissions.md](privacy-and-permissions.md) | Privacidade, LGPD e papéis |
| [architecture.md](architecture.md) | Arquitetura, dados e serviços |
| [testing.md](testing.md) | Testes e critérios de aceite |
| [roadmap.md](roadmap.md) | Fases e o que depende de aprovação |
