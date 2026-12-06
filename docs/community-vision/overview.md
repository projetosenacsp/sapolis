# Comunidade Vision · Visão geral

A Comunidade Vision é uma rede social educativa **demonstrativa**. Ela é uma extensão da SApólis Vision e mostra o que estudantes descobriram na cidade: lugares, aprendizados e leituras.

**Neste estágio:**
- tudo funciona localmente, só no navegador de quem usa;
- os perfis de exemplo são **fictícios** e marcados como tal;
- nada é enviado a servidores.

## O que não muda

| Item | Situação |
|---|---|
| SApólis Vision (câmera, mapa, descoberta, lições) | Continua igual. Ganhou apenas pontos de entrada. |
| Comunidade (aba Comunidade) | Desde 04/12/2026 o feed é a seção principal da aba, e Missões, Equipes e Evolução continuam como seções internas. Veja [integration](integration.md). |
| Barra inferior com 5 abas | Sem aba nova. A Comunidade Vision é uma tela interna. |
| Lumiri, identidade violeta, XP, áudio, fluxo de primeiro acesso | Preservados. |

## Arquivos

| Arquivo | Papel |
|---|---|
| `ui/cvision-data.js` | Camada de dados (`window.CVData`), sem interface |
| `ui/cvision.js` | Interface, navegação e ações (`window.SapCV`) |
| `ui/cvision.css` | Estilos com superfícies sólidas e modos claro e escuro |
| `index.html` | Entradas no Vision e inclusão dos arquivos (poucas linhas) |

**Como desligar:** remova os dois `<script>` e o `<link>` do `index.html`. Os botões de entrada continuam visíveis, mas param de responder. Para escondê-los, remova também as linhas `cvopen`, `cvsharevis` e `cvfromvis` do `index.html`.

## Documentos

| Documento | Assunto |
|---|---|
| [navigation](navigation.md) | Navegação |
| [feed-design](feed-design.md) | Desenho do feed |
| [post-creation](post-creation.md) | Criação de publicações |
| [profiles](profiles.md) | Perfis |
| [places](places.md) | Lugares |
| [vision-integration](vision-integration.md) | Integração com o Vision |
| [demo-data](demo-data.md) | Dados de demonstração |
| [data-model](data-model.md) | Modelo de dados |
| [privacy-and-safety](privacy-and-safety.md) | Privacidade e segurança |
| [backend-roadmap](backend-roadmap.md) | Plano para um servidor |
| [testing](testing.md) | Testes |
| [integration](integration.md) | Integração com "Aprender é melhor juntos" (04/12/2026) |
