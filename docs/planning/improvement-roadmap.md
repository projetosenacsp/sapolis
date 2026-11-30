# Roadmap de melhorias

Os códigos (D1, C2…) vêm de [sapolis-ux-audit.md](../research/sapolis-ux-audit.md).

**Situação em 29/11/2026:** fases 1 a 4 concluídas e entregues como documentação. **Nenhuma alteração no app foi feita.** A fase 5 aguarda aprovação.

| Fase | O quê | Estado |
|---|---|---|
| 1 | Pesquisa das referências | Concluída. O Quizlet não pôde ser lido. |
| 2 | Inventário e auditoria | Concluída |
| 3 | Plano priorizado | Concluída (este arquivo) |
| 4 | Design system em Markdown | Concluída (`docs/design-system`) |
| 5 | Correções de honestidade e bugs (P0 e P1) | **Aguardando aprovação** |
| 6 | Melhorias funcionais e de jogos (P2) | Aguardando |
| 7 | Refinamento visual e arte (P2 e P3, Higgsfield) | Aguardando |

## Fase 5: correções (estimativa de 1 sessão)

Nenhum item muda a navegação nem o visual.

| Item | O quê | Prior. |
|---|---|---|
| D1 | Usuário novo começa zerado. Quem já usa não é afetado. | P0 |
| D2 | Remover a notificação falsa do "Bruno" | P0 |
| C5 | Selo "Demonstrativo" no pódio da Comunidade | P1 |
| D3 | Ilustrações do Monte a Fórmula | P1 |
| D4 | Apelido opcional no lugar de "Mariana" | P1 |
| C1 | Revisão com datas reais | P1 |

## Fase 6: funcional e jogos (2 a 3 sessões)

| Item | O quê |
|---|---|
| C2 | XP de visita com pergunta |
| C3 | Etapa 5 pode ser pulada |
| Jogos | Explicação no erro (Conecte, Linha do Tempo, Investigação) |
| Jogos | Banco maior no Conecte |
| Jogos | Dicas no Monte a Fórmula |
| Acessibilidade | Verificar e corrigir o uso dos jogos por teclado, com `aria-live` |
| D5 | Remover funções duplicadas |
| C6 | Painel "Dominado / Precisa praticar" (funcionalidade nova, precisa de aprovação à parte) |

## Fase 7: visual e arte

| Item | O quê |
|---|---|
| B1 | Consolidar tokens CSS, sem mudança visual |
| B2 | Escala de títulos |
| B3 | Poses da Lumiri |
| B4 | Enxugar texto por card |
| D6 | CSS estático no lugar do Tailwind CDN (muda o build, precisa de aprovação) |
| Higgsfield | Até 3 artes, só com autorização de créditos |

## Fora do escopo sem aprovação explícita
- Mudar a navegação: 5 abas hoje, contra as 3 áreas descritas pelo usuário.
- Unificar os dois modelos de lição (C4).
- Criar Lumiri Running ou Cartas do Conhecimento.
- Migrar para React ou Next.
