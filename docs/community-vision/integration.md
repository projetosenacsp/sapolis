# Integração: Comunidade Vision + "Aprender é melhor juntos" (04/12/2026)

Agora existe **uma única área social**: a aba Comunidade da barra inferior.

```
Comunidade (aba da barra inferior)
├── Comunidade  → feed da Comunidade Vision (selecionada por padrão)
├── Missões     → Laboratório de Missões (sem mudanças)
├── Equipes     → como antes (estado honesto: "Em desenvolvimento")
└── Evolução    → XP, conquistas, revisão e ranking demonstrativo, com novos atalhos
```

## O que mudou

| Antes | Depois |
|---|---|
| A aba Comunidade abria em Missões. | Tocar no ícone Comunidade abre sempre o feed. Voltar de uma missão mantém a seção em que a pessoa estava. |
| O feed era uma tela interna separada, aberta pelo Explorar. | O mesmo feed aparece dentro da aba (`SapCV.panel()`). Não existe segunda implementação. |
| O cartão do Vision tinha o botão grande "Explorar Comunidade Vision". | Logo abaixo do cartão, solto no fundo do app, fica o **mural da comunidade**: 3 publicações do feed e o botão "Ver mais na comunidade". Em seguida vem o botão próprio "Como funciona e privacidade". |
| Subtítulo: "Explore desafios, compartilhe ideias e evolua." | Subtítulo: "Explore descobertas, compartilhe ideias e evolua." |
| As 3 seções tinham a mesma largura. | Barra compacta com 4 seções. O indicador violeta é medido e desliza até a seção ativa. |

## Arquivos alterados

### `lab/lab.js`
- **Seções:** nova seção `cv` em `TABS`, e o padrão passa a ser `cv`.
- **Desenho:** `panel()` desenha o feed pela `SapCV`. Sem a `SapCV`, cai em Missões.
- **Indicador:** `segThumb()` mede a seção ativa e desliza até ela.
- **Barra inferior:** `A.nav` foi envolvido para que o ícone Comunidade sempre abra o feed.
- **Evolução:** novos atalhos "Retomar missão" e "Revisar conteúdos".
- **API:** `SapLab.showFeed()`, `SapLab.panel()`, `SapLab.setTab()` e `SapLab.tab`.

### `ui/cvision.js`
- **Estado central:**
  - `FEED` é o estado `community.feed`.
  - `NAV.stack` guarda as telas internas (`post`, `profile`, `me`, `new`, `saved`, `search`, `notif`, `place`, `map`).
  - "Voltar" volta para a origem: Comunidade, Explorar ou a tela de descoberta.
- **Cartões:**
  - botão **Seguir/Seguindo** com largura fixa;
  - **"Explorar missão relacionada"**, que abre a primeira missão real da rota (`A.rg`) da disciplina;
  - "Conteúdo relacionado", que abre a lição.
- **Perfil:**
  - "Lugares compartilhados";
  - seções Publicações, Lugares, Descobertas e Leituras.
- **Mural:** `mural()` desenha o mural abaixo do cartão do Vision e se atualiza a cada vez que o Explorar é desenhado.
- **Publicar:** depois de publicar, a pessoa volta para o feed da Comunidade, com o cartão novo no topo.

### `ui/cvision.css`
Estilos do menu interno, do feed dentro da aba, do botão Seguir compacto, do perfil e do mural. São todos sólidos, sem vidro.

### `index.html`
- **Cartão do Vision:** o botão grande saiu. `#cv-mural` e o botão `.vhow-b` ("Como funciona e privacidade") ficam fora do cartão, sobre o fundo do app, com sombra e animações suaves (desligadas em movimento reduzido).
- **Textos:** os textos dos atalhos foram ajustados ("Ver descobertas na comunidade" e o cartão "Comunidade" em "Como funciona").

## O que não mudou

- A barra inferior e as 5 abas, a Ilha Dinâmica, a SApólis Vision (câmera e mapa), a Biblioteca, o Perfil, o onboarding e o XP.
- O Laboratório de Missões: missões, rascunhos, criação e entrada com código.
- **Equipes:** a seção continua mostrando que ainda não existe. Missões coletivas, convites e progresso do grupo dependem de um servidor, e **nada foi simulado** para preencher.

## Fluxos

1. **Pela barra inferior:** Comunidade → feed → publicação, perfil, criar → "Voltar" → feed, na mesma posição.
2. **Pelo Explorar:** mural → miniatura → publicação → "Voltar" → Explorar.
3. **Pelo Explorar:** mural → "Ver mais na comunidade" → o mesmo feed.
4. **Pelo Vision:** câmera ou mapa → descoberta → "Compartilhar descoberta" → editor → "Voltar" retorna à descoberta. Publicar leva ao feed.
