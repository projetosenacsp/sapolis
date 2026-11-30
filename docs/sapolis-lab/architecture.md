# Arquitetura

## Hoje
- Um único `index.html` (cerca de 368 KB) com HTML, Tailwind via CDN e JavaScript nativo.
- O estado fica em `localStorage` (`sapolis3`).
- O site é estático, publicado na Vercel.

## Proposta (sem migrar de framework)

### Front-end
O Lab fica em **arquivos próprios**, carregados pelo `index.html`, para não inchar o arquivo principal:

```text
lab/
  lab.js         componentes do Lab (Comunidade nova, Estúdio, missões)
  mecanicas.js   as mecânicas reutilizáveis
  lab.css        estilos só da Comunidade
```

A missão demonstrativa fica dentro de `lab.js`, na constante `DEMO`, para funcionar sem uma requisição extra. Quando houver backend, as missões passam a vir do banco no mesmo formato.

- **Componentes lógicos** (funções, não framework): `CommunityHub`, `MissionCard`, `MissionCreator`, `FileUploader`, `MissionEditor`, `ActivityRenderer`, `TeamWorkspace`, `LiveSession`, `StudentMission`, `TeacherDashboard`, `ProgressSummary`, `LumiriFeedback`.
- **Integração** com o app atual:
  - `RV.com` passa a chamar o `CommunityHub`;
  - o `rCom` atual vira a seção "Ranking" dentro de Evolução;
  - o XP é dado sempre por `award()`, com id estável (por exemplo `lab:<missão>:<etapa>`).
- **Leitura de arquivos no navegador**, com bibliotecas via cdnjs e versão fixa:
  - pdf.js para PDF;
  - JSZip para PPTX.

### Back-end (Fase 5, precisa da sua conta)
- **Recomendação:** Supabase, porque reúne num serviço só:
  - Postgres com regras de acesso (RLS);
  - autenticação;
  - armazenamento de arquivos;
  - Realtime para as salas.

  Tem plano gratuito para começar.
- **Funções de servidor na Vercel** (`/api/...`) para a IA, com a chave em variável de ambiente.
- **Alternativa:** Firebase. Evitar soluções que exijam servidor próprio.

### Entidades

| Entidade | Campos principais |
|---|---|
| perfil | id, apelido, papel, criado_em |
| turma | id, nome, professor_id, código_convite, expira_em |
| membro_turma | turma_id, perfil_id |
| equipe | id, turma_id ou sala_id, nome |
| missão | id, autor_id, título, disciplina, objetivo, modo, ritmo, estado (rascunho, publicada, encerrada), versão |
| etapa | id, missão_id, ordem, atividade (JSON, ver o pipeline de IA) |
| material | id, autor_id, caminho_storage, tipo, tamanho, páginas, excluído_em |
| sessão | id, missão_id, código, estado, etapa_atual, organizador_id, expira_em |
| participante | sessão_id, perfil_id, equipe_id, papel_na_equipe |
| resposta | id, sessão_id ou missão_id, perfil_id, etapa_id, dados, correta, criado_em |
| contribuição | id, equipe_id, etapa_id, perfil_id, tipo, conteúdo |
| progresso | perfil_id, missão_id, etapa_atual, concluída_em |
| recompensa | perfil_id, id_award, xp (espelha o `award()`, sem duplicar) |

As atividades têm **id estável** e tipo versionado (`tipo: "conecte@1"`). Assim, formatos novos entram sem recriar o app.

### Tempo real
Supabase Realtime, com estes canais por sessão:

| Canal | Conteúdo |
|---|---|
| presença | Quem está na sala |
| estado | Etapa atual, pausa |
| mosaico | Peças reveladas |

- **Reconexão automática**, com fila local das contribuições pendentes.
- **Fonte da verdade:** o banco. O canal só avisa as mudanças.

## Serviços externos e custos

| Serviço | Para quê | Custo |
|---|---|---|
| Vercel | Site e funções | Já em uso. O plano gratuito serve para protótipo. |
| Supabase | Banco, autenticação, arquivos, tempo real | Plano gratuito para começar; pago conforme o uso |
| API de IA | Gerar rascunhos de missão | Por uso; definir teto mensal |
| pdf.js e JSZip (cdnjs) | Ler arquivos | Grátis |

Os valores exatos devem ser consultados nas páginas de preço antes de contratar.
