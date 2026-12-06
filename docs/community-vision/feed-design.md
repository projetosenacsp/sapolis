# Desenho do feed

## Topo

- **Título e subtítulo:** "Comunidade Vision" e "Descubra o que outras pessoas estão aprendendo."
- **Botões:** buscar, notificações (com contador de não vistas) e criar (+).
- **Lumiri discreta:** "Vamos descobrir o que outras pessoas aprenderam?"
- **Atalhos:** Mapa de Descobertas, Salvas e Meu perfil.

## Filtros

O indicador violeta desliza sob o filtro ativo.

| Filtro | Regra |
|---|---|
| Para você | Todas as publicações visíveis. Vêm primeiro as suas das últimas 24 h, depois as de quem você segue, depois as das disciplinas escolhidas nas preferências. Dentro de cada grupo, as mais recentes primeiro. |
| Descobertas | Tipo "Aprendizado" |
| Lugares | Tipo "Lugar", com uma faixa dos 8 lugares do catálogo no topo |
| Leituras | Tipo "Leitura" |
| Seguindo | Só os perfis seguidos. Sem nenhum, mostra um estado vazio com sugestões de perfis. |

## Publicação

**Cabeçalho:**
- avatar com a inicial;
- nome, com o selo **Perfil fictício** ou **Só neste aparelho**;
- @usuário, tempo e lugar;
- menu "⋯".

**Mídia:**

| Situação | O que aparece |
|---|---|
| Publicação com foto | A foto da pessoa, com a legenda "Sua foto" |
| Lugar sem foto | A ilustração SVG do Vision, com a legenda "Ilustração" |
| Leitura sem foto | Uma capa ilustrativa (título e autor), com a legenda "Capa ilustrativa" |

**Corpo, separado em três blocos:**
- **Relato:** "Relato (exemplo)" nos perfis fictícios ou "Relato pessoal" nas suas publicações.
- **Informação verificada · SApólis:** vem do catálogo `PL`, nunca do relato.
- **Etiquetas:** disciplina, lugar (abre os detalhes) e tema do ENEM.
- **Abrir atividade relacionada:** a lição da disciplina.

**Ações:**
- curtir, com contador;
- comentar, com contador;
- salvar;
- compartilhar.

## Movimento

- **Cartões:** entram com um deslize curto.
- **Curtir e salvar:** o ícone pulsa ao tocar.
- **Filtros:** a troca de filtro faz a lista aparecer suavemente.
- **Movimento reduzido:** com `prefers-reduced-motion` ou a opção do app, nada disso anima.

## Cores

Sem vidro, transparência de superfície ou desfoque. Os modos claro e escuro usam os mesmos tokens:

| Token | Claro | Escuro |
|---|---|---|
| Superfície | #FFFFFF | #17131E |
| Elevada | #F4EEFF | #211A2C |
| Borda | #E6DBFA | #2E2639 |
| Primária | #6D28D9 | #7938EB |
| Destaque | #7C3AED | #985BFF |
| Texto | #1E1530 | #F8F7FC |

**Telas largas:** acima de 700 px, o conteúdo fica limitado a 620 px de largura.
