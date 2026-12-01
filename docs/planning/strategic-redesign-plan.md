# Plano estratégico de refinamento premium

**Situação em 30/11/2026:**
- Etapas 1 a 5 concluídas.
- **Etapa A (apresentação) implementada e testada:** veja [onboarding-design.md](../design-system/onboarding-design.md).
- Lumiri Sound Pack integrado: veja [08-sound-haptics.md](../design-system/08-sound-haptics.md).
- Figma documentado em https://www.figma.com/design/qIq3FvDZY2Am07kbMXGibW (tokens, componentes locais e 7 telas).
- **Etapa B (transições de tela) implementada e testada:** veja [motion-system.md](../design-system/motion-system.md).
- **Etapa C (tipografia, botões, nome) implementada e testada:** veja [03-typography.md](../design-system/03-typography.md).
- **Etapa D (jogos explicam o erro, ilustração do Monte a Fórmula) implementada e testada:** veja [13-game-design.md](../design-system/13-game-design.md).
- **Plano A–D concluído.**

Princípio: a SApólis continua sendo a SApólis, mais fluida, refinada e objetiva. Sem reconstrução, sem vidro, sem trocar a Lumiri.

## 1. Integrações (verificadas por leitura, sem alterar nada)

| Ferramenta | Status | O que a conta permite | Uso recomendado |
|---|---|---|---|
| **Figma** | Conectado (usuário Marcello, equipe "starter", **assento View**) | Ler arquivos, capturas e variáveis. Escrever em arquivos da equipe provavelmente exige assento de edição; não testei, porque seria uma ação de escrita. | Opcional: documentar tokens e telas da apresentação num arquivo Figma, se houver permissão de edição |
| **v0** | Conectado. 0 créditos usados em 7 dias, plano com 0 créditos incluídos. | Criar chats e gerar componentes, o que **consome créditos sob demanda** | Não recomendado agora: os componentes ficam no HTML/CSS atual |
| **Framer** | Conectado (workspace gratuito, admin) | Criar e editar projetos | Não recomendado: o movimento já é implementado direto no CSS/JS da SApólis |
| **Canva** | Conectado, sem Brand Kit | Criar e editar designs, gerar imagens | Opcional: peças de divulgação. Não é necessário para o app. |
| **Lovable** | Conectado (workspace próprio, owner) | Criar apps, o que **consome créditos** | Não recomendado: não vamos recriar a SApólis em outra plataforma |
| **Higgsfield AI** | Conectado. Plano gratuito, **10 créditos**, nenhum workspace selecionado. | Pela descrição do próprio conector, **ele não gera mídia nem envia arquivos**: só consulta saldo, modelos e gerações e importa vídeo | Não serve para gerar ilustrações por esta integração. Arte nova teria de ser feita no site da Higgsfield, com sua autorização. |
| **Supabase** | Conectado. Organização "SApólis", **nenhum projeto criado**. | Criar projeto, banco, autenticação e tempo real. Criar projeto pode ter custo e exige confirmação. | Fase de backend do Lab (equipes, salas, publicação). Não mexer por estética. |
| **Claude in Chrome** | **Indisponível nesta sessão** (nenhuma ferramenta exposta) | — | Substituído pelos testes atuais: Chrome headless com servidor local e capturas em 320 a 430 px |
| Skill `figma/mcp-server-guide` | **Não existe** nesta instalação | Existem as skills `figma-use`, `figma-generate-library`, `figma-generate-design` e outras | Só se o uso do Figma for aprovado |

## 2. Auditoria resumida: apresentação (7 telas, capturas em 390 px, modo claro)

| Tela | Estado | Problema observado | Refinamento proposto |
|---|---|---|---|
| 1 · Boas-vindas | Lumiri central, 3 ícones de disciplina, cidade ao fundo, título preservado | ~180 px vazios no topo; o conjunto fica baixo e a Lumiri pequena para a tela | Centralizar o palco verticalmente; Lumiri entra com mola e brilho suave; ícones flutuam devagar (1 animação discreta); título com um pouco menos de peso |
| 2 · Premium | Lumiri no centro de um disco branco e 4 miniaturas em órbita | Disco branco liso "apaga" a Lumiri; miniaturas alinhadas demais, com cara de grade | Halo violeta sólido no lugar do disco; miniaturas com leve rotação, tamanhos variados e entrada escalonada com mola; toque abre a prévia (já existe) |
| 3 · Running | Arte estática com selo "Em desenvolvimento" | O selo cobre o placar da arte; não há vídeo (removido antes, a seu pedido) | Selo abaixo da arte; moldura de celular. **Decisão sua sobre o vídeo** (veja abaixo). |
| 4 · Quebra-cabeça | Arte original grande | ~300 px vazios abaixo; nenhuma ligação visual com "montar conceitos" | Arte ocupa a altura disponível; 3 peças de conceito se encaixam na entrada (só na entrada) |
| 5 · Cartas | 1 imagem horizontal pequena com 3 cartas | Cartas pequenas e ~450 px vazios | A mesma arte vira **3 cartas em leque** (recortes da imagem original), com leve rotação e sobreposição; tocar destaca uma carta; leitura preservada |
| 6 · Trilhas | Arte da Lumiri com fones | Espaço vazio abaixo; nada sugere áudio | Ondas sonoras decorativas animadas e discretas, **sem player funcional**, com o selo "prévia ilustrativa" |
| 7 · Personalização | Painel violeta, balão e checklist | Composição boa. Botão "Personalizar meus estudos" já existe fora do modo revisão. | Itens do checklist entram em sequência; balão com a entrada de gota |
| Todas | Transição lateral simples | O conteúdo não se distribui na altura; cada tela usa o espaço de um jeito | Palco flexível entre cabeçalho e botão; transição entre telas com mola (deslizar + aparecer, 320 ms) |

## 3. Auditoria global: principais problemas reais

1. **Navegação:** o app tem **5 abas** (Biblioteca, Comunidade, Explorar, Desafios, Perfil), e o seu pedido fala em "três abas". Não vou mudar sem decisão sua.
2. **Tipografia:** tamanhos de título variam por tela (38 px no Perfil, 28 px nas internas, 22 a 24 px em cards). "Bom dia, Mariana." ainda é nome fixo no Perfil.
3. **CSS:** `:root` é redefinido várias vezes e há regras com `!important`, o que deixa os ajustes imprevisíveis. A consolidação é feita sem mudança visual (B1 da auditoria anterior).
4. **Dados iniciais fictícios** em `fresh()` (1237 XP, 11 dias) para usuários novos (D1 da auditoria). Isso afeta a credibilidade da gamificação.
5. **Jogos antigos:** quase não explicam o erro (critério 4 em [13-game-design.md](../design-system/13-game-design.md)); Monte a Fórmula sem ilustração (D3).
6. **Já resolvidos nesta sessão:** Lab na Comunidade, ilha dinâmica, sistema de molas, conquistas, histórico compacto.

## 4. Plano por etapas (cada uma testada antes da próxima)

| Etapa | O quê | Arquivos | Risco |
|---|---|---|---|
| **A** | Apresentação: refinamentos da tabela da seção 2 | Novo `onboarding/onboarding.css` (+ pequenos ajustes em `tSlide` no `index.html`) | Baixo. Mesmas 7 telas, mesmo fluxo e mesmas chaves salvas. |
| **B** | Transições de tela e abertura de cartões (o cartão tocado "cresce" até a tela; o conteúdo aparece em seguida) | `motion/` | Médio: precisa de alternativa sem View Transitions |
| **C** | Tipografia, botões e cartões padronizados (escala de 3 títulos, alturas de botão) + "Mariana" no Perfil | Novo `ui/refine.css` + `index.html` | Médio: regressão visual nos 3 modos |
| **D** | Jogos antigos: explicação no erro, dica, ilustração do Monte a Fórmula | `index.html` | Baixo a médio |
| **E** | Documentação final e atualização das specs | `docs/` | — |

**Ferramentas usadas:** código local + testes no Chrome headless + capturas. Figma só se você aprovar e houver permissão de edição. Nenhuma ferramenta que consome créditos.

## 5. O que fica intacto
- Logotipo e nome SApólis, Lumiri e Lumiri Neon, paleta violeta, ilustrações e capas originais.
- Modo claro como padrão e modo escuro opcional.
- Biblioteca, rotas, Vision, minijogos, Comunidade e Lab, Perfil, XP e progresso dos estudantes.
- Fluxo: Apresentação → Preferências → Tutorial → Plataforma.
- Número de abas atual, salvo decisão sua.
- Arquitetura HTML, CSS, Tailwind e JS; GitHub e Vercel.

## 6. Documentação: mapa sem duplicação

| Pedido | Onde fica |
|---|---|
| design-principles | [00-overview.md](../design-system/00-overview.md) (atualizar) |
| visual-identity | [01-brand-principles.md](../design-system/01-brand-principles.md) + [02-color.md](../design-system/02-color.md) |
| design-tokens | **novo** `design-tokens.md` (consolida cor, espaço e movimento) |
| typography | [03-typography.md](../design-system/03-typography.md) |
| components | [05-components.md](../design-system/05-components.md) |
| motion-system | **novo**: [motion-system.md](../design-system/motion-system.md) (criado) |
| mascot-guidelines | [01-brand-principles.md](../design-system/01-brand-principles.md) (seção Lumiri ampliada) |
| onboarding-design | **novo** `onboarding-design.md` (na Etapa A) |
| game-design | [13-game-design.md](../design-system/13-game-design.md) |
| accessibility | [10-accessibility.md](../design-system/10-accessibility.md) |
| duolingo-design-analysis | [duolingo-design-analysis.md](../research/duolingo-design-analysis.md) + estudo completo na skill `estilo-duolingo` |
| apple-motion-analysis | **novo**: [apple-motion-analysis.md](../research/apple-motion-analysis.md) (criado) |
| sapolis-visual-audit | [sapolis-ux-audit.md](../research/sapolis-ux-audit.md) (atualizar) |
| implementation-priorities | [feature-priorities.md](feature-priorities.md) (atualizar) |
