# Privacidade e segurança

## O que já vale na demonstração

| Regra | Como foi feito |
|---|---|
| Nada sai do aparelho | Sem servidor nem chamada de rede. Aviso no feed, na prévia e no perfil. |
| Perfil privado por padrão | Só você vê o que publica |
| Sem localização de pessoas | Nenhum GPS é pedido. As publicações têm só o lugar público do catálogo, nunca coordenadas da pessoa. |
| Fotos | Ficam no IndexedDB. Um aviso pede para evitar rostos de outras pessoas, placas e o endereço de casa. |
| Denunciar | Escolha do motivo. A denúncia é registrada e a publicação é ocultada neste aparelho. A mensagem diz que, com um servidor, ela iria para a moderação. |
| Bloquear e desbloquear | Esconde publicações e comentários do perfil e remove o "seguir" |
| Excluir o próprio conteúdo | Publicações (texto, comentários e foto) e comentários |
| Apagar tudo (LGPD) | "Apagar meus dados da Comunidade Vision", em Meu perfil |
| Mensagens privadas | **Não existem**, de propósito |
| Livros | Sem arquivos nem capas protegidas: só título, autor e tema |
| Links | Sem links fictícios. Compartilhar usa `navigator.share` só com texto. Sem esse recurso, o texto é copiado e um aviso diz que não há link. |
| Texto do usuário | Sempre escapado antes de entrar no HTML (`esc`), contra injeção de código |

## Antes de virar uma rede real

- Consentimento dos responsáveis para menores de 18 anos e base legal na LGPD.
- Moderação humana, com fila de denúncias e prazos.
- Filtro de conteúdo e de dados pessoais em textos e fotos, incluindo a remoção dos metadados EXIF de localização.
- Política de retenção dos dados e como exportá-los.
- Controle de visibilidade (privado, turma ou escola) definido pela escola.
