# 03 · Tipografia

## Objetivo
Dar hierarquia clara e consistente entre as abas, as telas internas e as atividades.

## Princípios
- Poucos estilos de texto, cada um com uma função.
- O tamanho do cabeçalho indica o nível da tela, não a vontade de destacar.

## Regras visuais
- Pilha de fontes atual `--ui`: `-apple-system`, SF Pro, Inter, Segoe UI, Roboto, `system-ui`.
- Caveat só em detalhes da marca, nunca em instruções.

## Escala (proposta, a partir dos tamanhos já usados)

| Nível | Uso | Tamanho | Peso | Entrelinha |
|---|---|---|---|---|
| T1 | Título de aba (Biblioteca, Perfil) | `clamp(30px, 8vw, 38px)` | 700 | 1.06 |
| T2 | Título de tela interna (lição, jogo) | 28px | 700 | 1.1 |
| T3 | Título de card | 22px | 650 | 1.15 |
| Corpo | Texto | 15px | 400 | 1.5 |
| Apoio | Legendas, metadados | 13px | 500 | 1.4 |
| Rótulo | Botão | 15px | 650 | 1 |

## Regras de comportamento
- Respeitar o zoom do navegador: nunca bloquear `user-scalable`.
- Números de XP e placar usam algarismos tabulares (classe `.tn`).

## Tokens
`--ui`, `--serif` (hoje igual a `--ui`) e os tamanhos da tabela acima.

## Exemplos
"Biblioteca" em T1, "Matemática" (detalhe) em T2, "Lição 1" (card) em T3.

## Contraexemplos
- Um T1 dentro de um card.
- Três tamanhos diferentes de título de card na mesma tela.

## Acessibilidade
- Corpo com no mínimo 15 px. Apoio com no mínimo 13 px.
- `h1` a `h3` em ordem lógica, sem pular nível.

## Responsividade
- T1 com `clamp`. Abaixo de 360 px, quebrar a linha em vez de reduzir abaixo de 28 px.

## Critérios de aceite
- Toda tela usa no máximo 3 níveis de título.
- Nenhum texto de instrução menor que 13 px.

## Implementado (Etapa C, 30/11/2026)

Arquivo: `ui/refine.css`, carregado depois dos demais estilos.

| Token | Valor | Onde |
|---|---|---|
| `--fs-tab` | `clamp(28px, 7.6vw, 32px)`, peso 800 | Título das abas: Biblioteca, Comunidade, Desafios e Perfil (antes variava de 26 a 34 px) |
| `--fs-screen` | 26 px | Título de tela interna (`#v-in .h2`, `#v-les .h2`) |
| `--fs-section` | 22 px | Referência para títulos de seção (já era o tamanho mais usado, 27 ocorrências) |

**Botões:** as alturas já eram coerentes e foram mantidas (principal 48, secundário 44, apresentação 56). Foram acrescentados o estado desativado do secundário e o contorno de foco em formato de pílula.

**Cartões:** os raios variam de 20 a 34 px, mas cada tipo de cartão é consistente consigo mesmo. Não foram alterados, porque a mudança afetaria muitas telas por pouco ganho.

**Nome do estudante:** acabou o "Mariana" fixo.
- **Perfil:** a saudação segue a hora do aparelho (Bom dia, Boa tarde, Boa noite) e usa o apelido opcional, se houver. O apelido é definido em Comunidade › Evolução e fica só no aparelho.
- **Resumo do questionário:** "Sua jornada começa aqui!".
