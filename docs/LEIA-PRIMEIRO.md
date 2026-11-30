# Como ler e aplicar estas especificações

Documento para Claude, ou qualquer pessoa ou agente, que for trabalhar no SApólis ou criar um app novo a partir destas specs.

## Ordem de leitura

1. Este arquivo.
2. [planning/acceptance-criteria.md](planning/acceptance-criteria.md): regras absolutas e o que conta como "pronto".
3. [research/sapolis-ux-audit.md](research/sapolis-ux-audit.md): o estado **real** do app hoje, separando o que funciona do que é demonstrativo.
4. [design-system/00-overview.md](design-system/00-overview.md) e depois só os capítulos ligados à tarefa.
5. [planning/improvement-roadmap.md](planning/improvement-roadmap.md): em que fase o trabalho está e o que já foi aprovado.

## Como interpretar o conteúdo

Cada afirmação nos documentos de pesquisa vem marcada assim:

| Marca | Significado |
|---|---|
| **[Fato]** | Observado em fonte pública, com link em [references-and-sources.md](research/references-and-sources.md). |
| **[Inferência]** | Conclusão nossa a partir dos fatos. Pode estar errada. |
| **[Proposta]** | Decisão original para o SApólis. Não descreve a prática de nenhuma empresa. |

Os valores de token (cores, raios, curvas, durações) são **do SApólis** e foram extraídos do `index.html` ou propostos por nós. Nenhum número aqui é valor oficial do Duolingo, da Apple, do Quizlet ou do Brilliant.

## Regras absolutas

**Preservar o que existe**
- Não reconstruir do zero.
- Não apagar funcionalidades.
- Não mexer no que já funciona.
- Não alterar o progresso do estudante.

**Identidade**
- Não substituir a Lumiri.
- Manter a identidade violeta.
- Não copiar o Duolingo.
- Não trocar arte original por placeholder.

**Escopo e aprovação**
- Não mudar a navegação principal sem aprovação.
- Não fazer mudança extensa sem plano aprovado.
- Não migrar para React ou Next sem aprovação.

**Honestidade**
- Não criar função falsa.
- Não inventar resultado de teste.

**Publicação**
- Não remover arquivos necessários à publicação no GitHub e na Vercel.

## Fluxo obrigatório para criar qualquer app novo com estas specs

1. **Perguntar o que a pessoa quer**: objetivo, público, plataforma e prazo.
2. **Entender o foco**: aprendizado, produtividade, comércio ou entretenimento, e qual é a ação principal.
3. **Fazer o plano de produto e UX**: telas, fluxo principal, estados (vazio, carregando, erro, sucesso) e quais dados são reais e quais são simulados.
4. **Adaptar as specs**: usar só o que serve ao foco. **Gamificação não é obrigatória.** XP, ofensiva e mascote só entram se apoiarem o objetivo.
5. **Pedir aprovação** do plano antes de construir.
6. **Construir** em etapas pequenas e verificáveis.
7. **Validar** com testes reais: navegador, larguras de 320 a 1280 px, teclado e modo escuro. Relatar falhas como falhas.

## Ao terminar uma tarefa

- Diga o que foi testado e como. Diga também o que **não** foi testado, por exemplo Safari ou iPhone real.
- Funções demonstrativas continuam marcadas como "beta" ou "demonstrativo" na interface.
- Atualize a auditoria e o roadmap quando um item mudar de estado.
