# Plano para um servidor

> **Não conectar nem publicar dados reais sem autorização e um planejamento de segurança.** Nada foi conectado nesta etapa.

## Proposta (Supabase, por exemplo)

1. **Autenticação:** contas da escola. Menores de idade só entram com consentimento dos responsáveis.
2. **Tabelas:** espelhar o [modelo de dados](data-model.md).
   - `profiles`, `posts`, `comments`, `follows`, `likes`, `bookmarks`, `reports`, `blocks`, `notifications`.
   - `places` vem do catálogo, só para leitura.
3. **RLS (Row Level Security):**
   - cada pessoa lê só o que a escola ou turma permite;
   - cada pessoa escreve e apaga só o que é seu;
   - denúncias ficam visíveis só para a moderação.
4. **Storage para fotos:**
   - bucket privado com URLs assinadas e prazo curto;
   - remoção do EXIF no envio;
   - limite de tamanho.
5. **Moderação:** fila de denúncias, ocultação automática depois de N denúncias e revisão humana.
6. **Notificações:** geradas no servidor por eventos reais (comentário, novo seguidor), com limite de frequência.
7. **Migração:** oferecer o envio das publicações locais, uma a uma, com confirmação. Nunca enviar automaticamente.

## Pontos de troca no código

- `ui/cvision-data.js`: trocar as funções da `CVData` por chamadas assíncronas. A interface já usa `create` e `remove` como assíncronas, e as outras funções viram promessas.
- `PROFILES` e `DEMO_*`: sair do código e vir do servidor.
