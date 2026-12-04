# Modelo de dados

**Onde ficam os dados:**
- **localStorage `sapolis_cv1`:** textos e interações (versão 1).
- **IndexedDB `sapolis-cv` → `img`:** fotos, guardadas como Blob.
- **API:** `window.CVData`. A interface não lê o localStorage direto.

## Entidades

| Entidade | Campos | Onde vive hoje |
|---|---|---|
| **CommunityProfile** | `id, name, handle, bio, color, demo` | `PROFILES` (fictícios). O perfil `me` vem do apelido do app. |
| **Post** | `id, type ('lugar' \| 'aprendizado' \| 'leitura'), author, ts, place, subj, title, text, book{t,a,theme} \| read, img, local, demo` | `DEMO_POSTS` e `state.posts` (os seus) |
| **Comment** | `id, post, by, text, ts` | `DEMO_CMTS` e `state.cmts` (os seus) |
| **Follow** | `profileId` seguido por `me` | `state.follows` |
| **Like** | `[postId, profileId]` | `DEMO_LIKES` e `state.likes` (os seus) |
| **Bookmark** | `postId` | `state.marks` |
| **EducationalPlace** | `id, n, loc, r, k, t, d, h` | Catálogo `PL` do Vision. Somente leitura. |
| **LearningReference** | `t, a, y, theme` | `READS` e `post.book` |
| **Notification** | `id, t, ts, seen, go{v,id}` | `state.notifs` (máximo de 30) |

**Outros dados locais:**
- `hidden`: publicações ocultadas;
- `blocked`: perfis bloqueados;
- `reports`: denúncias registradas;
- `ach`: conquistas;
- `seen.places` e `seen.lessons`: progresso pedagógico.

## API (`CVData`)

| Função | O que faz |
|---|---|
| `posts({filter, author, place, q, ids})` | Lista publicações (ver [feed-design](feed-design.md)) |
| `post(id)` | Uma publicação |
| `profile(id)` | Um perfil |
| `ref(post)` | A referência de leitura da publicação |
| `toggleLike`, `likeCount`, `liked` | Curtidas |
| `comments`, `addComment`, `delComment` | Comentários. `delComment` só apaga os seus. |
| `toggleMark`, `marked`, `saved` | Publicações salvas |
| `toggleFollow`, `following` | Seguir |
| `report`, `block`, `unblock` | Denunciar e bloquear |
| `create(post, blob)` | Publica (assíncrona) |
| `remove(id)` | Exclui (assíncrona) |
| `notif`, `unseen`, `seeAll` | Notificações |
| `seen(kind, id)` | Registra o progresso pedagógico |
| `img.put/get/del/clear` | Fotos no IndexedDB |
| `clearAll()` | Apaga tudo (LGPD) |
| `load()` | Relê o localStorage |
