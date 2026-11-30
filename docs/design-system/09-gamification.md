# 09 · Gamificação: XP, níveis, ofensiva e conquistas

## Objetivo
Motivar a prática regular sem tirar o foco do conteúdo e sem números falsos.

## Princípios
- **XP vem de aprendizagem.** Lição, acerto, jogo concluído.
- **Nada começa preenchido.** Um usuário novo tem 0 XP e 0 dias.
- **A ofensiva incentiva, não pune.** Perder a ofensiva não gera culpa.
- **Gamificação é opcional em outros apps** (passo 4 do fluxo em [LEIA-PRIMEIRO.md](../LEIA-PRIMEIRO.md)).

## Regras visuais
- XP e ofensiva no topo, sem animação contínua.
- Nível mostrado como progresso até o próximo nível (`lvl()=floor(xp/500)`).

## Regras de comportamento
- `award(id, xp, label)` dá XP uma vez por id. Preservar isso.
- A ofensiva conta dias com atividade real (`S.days`).
- **Ranking:** enquanto não houver usuários reais, mostrar selo "Demonstrativo" ou trocar por comparação com a própria semana anterior.

## Tabela de XP (atual)

| Ação | XP | Avaliação |
|---|---|---|
| Lição concluída | `r.xp` por rota | OK |
| Quebra-cabeça | 30 | OK |
| Conecte | 40 | OK |
| Linha do Tempo | 40 | OK |
| Investigação | até 50, proporcional aos acertos | OK |
| Relâmpago | até 40, proporcional aos acertos | OK |
| Fórmula | 25 | OK |
| Monte a Fórmula | 30 | OK |
| Conexão completa | 60 | OK |
| **Registrar visita** | **40, sem atividade** | **Revisar (C2)** |

## Tokens
`--g` para a barra de nível e `#i-flame` para a ofensiva.

## Exemplos
"Ofensiva: 3 dias. Faça uma atividade hoje para manter."

## Contraexemplos
- Começar com 1237 XP e 11 dias (bug atual, D1).
- Notificação de outro usuário inventado (D2).

## Acessibilidade
A ofensiva e o XP são lidos como texto ("3 dias de ofensiva"), não só pelo ícone.

## Responsividade
Abaixo de 360 px, o topo mostra só o número e o ícone.

## Critérios de aceite
- Usuário novo vê 0 XP, 0 dias e nenhuma revisão fictícia.
- Nenhum XP sem uma ação de aprendizagem.
- Nada demonstrativo sem rótulo.
