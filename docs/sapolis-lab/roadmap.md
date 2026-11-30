# Roadmap do SApólis Lab

| Fase | Entrega | Depende de | Estado |
|---|---|---|---|
| 1. Auditoria | Diagnóstico e esta documentação | — | **Concluída** (29/11/2026) |
| 2. Comunidade nova | Missões, Equipes e Evolução; estética das referências; ranking em Evolução com selo; missão demonstrativa jogável individualmente | Aprovada | **Concluída** (29/11/2026) |
| 3. Estúdio de Missões | Upload, leitura real de PDF, PPTX e texto no navegador, configuração, editor manual, rascunho local, prévia | Aprovada | **Concluída** (29/11/2026) |
| 4. Primeiras mecânicas | Conecte as Ideias, Linha do Tempo Viva, Monte o Conhecimento; depois Investigação, Descubra o Conceito, Decisões, Cartas | Aprovada | **Primeira leva concluída**, mais Investigação e Descubra o Conceito; Decisões e Cartas pendentes |

## O que foi entregue nas Fases 2 a 4

- **Código:**
  - `lab/lab.js`: hub da Comunidade, player de missões, Estúdio e missão demonstrativa (o conteúdo está no próprio arquivo, constante `DEMO`).
  - `lab/mecanicas.js`: as 5 mecânicas.
  - `lab/lab.css`: estilos.
  - O `index.html` ganhou só 3 linhas (o link do CSS e os 2 scripts).
- **Integração:**
  - `RV.com` aponta para o novo hub;
  - o `rCom` original continua no arquivo, sem uso;
  - o XP é dado por `award()` com ids `lab:<missão>:<etapa>` e `lab:<missão>:fim`, então não duplica;
  - os erros entram na revisão existente (`addRev`).
- **Dados novos, todos locais:**
  - `S.lab` guarda o progresso e a lista "Para revisar";
  - `S.nick` guarda o apelido opcional;
  - `localStorage.sapLabDrafts` guarda os rascunhos do Estúdio, sem o texto do material;
  - `localStorage.sapLabTab` lembra a área aberta.
- **Leitura de arquivos no navegador:**
  - pdf.js 3.11.174 e JSZip 3.10.1, via cdnjs;
  - só são carregados quando alguém envia um arquivo.
- **Testes (Chrome headless, servidor HTTP local):**
  - roteiro do Lab com 82 verificações, todas OK;
  - regressão completa do site com 48 verificações, todas OK;
  - nenhum erro de JS;
  - capturas em 320, 390 e 430 px, nos modos claro e escuro.
  - **Não testado:** Safari/iPhone, Android real, leitor de tela real (só a semântica ARIA foi conferida) e PDF escaneado.
| 5. Backend | Autenticação, papéis, turmas, publicação, salas, resultados | **Conta Supabase + aprovação + revisão de privacidade** | Bloqueada |
| 6. IA | Rascunhos de missão a partir de materiais | **Chave de API no servidor + teto de custo** | Bloqueada |
| 7. Cooperação | Equipes, papéis, Mosaico em tempo real | Fase 5 | Bloqueada |
| 8. Refinamento | Animações finais, falas da Lumiri, acessibilidade, desempenho | — | Contínua |

## O que fica visível enquanto o backend não existe

| Recurso | O que aparece |
|---|---|
| Entrar com código | Folha explicando que salas exigem conexão, com o selo "Em desenvolvimento" |
| Equipes | Estado vazio honesto |
| Publicar missão | Indisponível; existem "Salvar rascunho neste aparelho" e "Testar missão" |
| Sugestões por IA | Indisponíveis; aparece "Criar manualmente" |

Nada simula outros usuários.

## Decisões pendentes do usuário
1. Aprovar as Fases 2, 3 e 4.
2. Aprovar a separação do Lab em `lab/*.js` e `lab/lab.css`.
3. Escolher o backend (recomendação: Supabase) e criar a conta.
4. Escolher o provedor de IA e o teto de custo.
5. Definir se o ranking fictício (`FR`) sai agora ou fica com o selo "Demonstrativo" até existirem usuários reais.
