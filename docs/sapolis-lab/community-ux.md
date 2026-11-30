# Comunidade: UX e interface

## Princípios
- **Uma tela, uma tarefa principal.**
- Mostrar no máximo 3 blocos na primeira dobra. O resto aparece por expansão ("Ver tudo").
- **Menos informação passiva, mais experiência.** A primeira coisa na tela é uma missão para fazer, não um ranking.

## Estrutura da aba

Ordem dos blocos:

1. **Cabeçalho:** título "Aprender é melhor juntos." e subtítulo "Explore desafios, compartilhe ideias e evolua.", com a Lumiri pequena e curiosa à direita.
2. **Controle segmentado:** Missões · Equipes · Evolução, no mesmo componente da Biblioteca (`.lseg`). A área escolhida fica lembrada.
3. **Conteúdo da área escolhida**, descrito abaixo.

### Área Missões
1. **Cartão "Sua próxima missão":** ilustração do lugar ou conteúdo, disciplina, título curto, tipo de atividade em ícone e texto, progresso quando já iniciada e botão "Participar" ou "Continuar".
2. **Duas ações lado a lado:** **Criar missão**, botão principal violeta, e **Entrar com código**, botão secundário claro.
3. **Missões disponíveis:** carrossel horizontal com cartões compactos de 152 px, como o `miniCard` da Biblioteca.
4. **Em andamento:** lista de até 2 itens, com "Ver tudo" para o resto.

### Área Equipes
- Mostra as equipes do estudante, cada uma com nome, ícone, membros (apelidos) e o mosaico em miniatura.
- **Sem backend:** um estado vazio honesto, com a Lumiri e o texto "Equipes precisam de conexão com a turma. Em breve." O selo "Em desenvolvimento" fica visível.

### Área Evolução
- **Seu progresso:** pílulas com dados reais, no estilo das referências: XP da semana, ofensiva e missões concluídas.
- **Domínio por conteúdo:** "Dominado / Precisa praticar", calculado a partir dos acertos guardados.
- **Conquistas recentes:** até 3, com "Ver todas".
- **Ranking entre amigos:**
  - o pódio atual, preservado;
  - controle Semana · Amigos · Turma;
  - selo **"Demonstrativo"** visível no topo enquanto não houver usuários reais;
  - opção "Participar sem aparecer".

## Estética (só nesta aba)

Inspirada nas referências do Dribbble, dentro da identidade SApólis.

| Elemento | Modo claro | Modo escuro roxo (existente) |
|---|---|---|
| Fundo | Branco neutro | Atual |
| Cartão | Lilás claro (`#F4F0FF`), borda `--gb`, raio de 22 px | Violeta escuro (`#1C1330`), borda `rgba(255,255,255,.08)` |
| Cartão de destaque | Bloco violeta sólido (`--v`) com texto branco | Violeta com brilho neon contido |
| Botão principal | `.btn` violeta | Claro (regra atual do modo escuro) |
| Pílulas de estatística | Fundo branco, ícone colorido de 16 a 20 px, número em peso 800 | Fundo `rgba(255,255,255,.06)` |
| Ilustração | Arte original do projeto (capas, Lumiri, ícones) | Lumiri Neon |

**Evitar:**
- ícones grandes;
- textos longos;
- mais de um gradiente por tela;
- sombra com desfoque grande;
- cartões vazios.

## Estados
- **Carregando:** esqueleto dos cartões.
- **Vazio:** Lumiri com uma frase e uma ação.
- **Erro:** mensagem e "Tentar de novo".
- **Sem backend:** selo "Em desenvolvimento" e explicação curta. **Nunca** simular outros usuários.

## Acessibilidade
- O controle segmentado usa `role="tablist"` e funciona com as setas.
- Os cartões são botões com `aria-label` completo.
- O selo "Demonstrativo" é lido pelo leitor de tela.
