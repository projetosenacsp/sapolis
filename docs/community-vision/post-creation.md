# Criação de publicações ("Nova descoberta")

Lumiri: "Qual descoberta você quer compartilhar?"

## Passos

1. **Tipo:** Lugar, Aprendizado ou Leitura.
2. **Conteúdo:**

| Tipo | Campos obrigatórios | Opcionais |
|---|---|---|
| Lugar | Lugar do catálogo, relato | Foto |
| Aprendizado | Título, disciplina, relato | Lugar, foto |
| Leitura | Título, autor, tema do ENEM, relato | Foto própria |

   Na leitura, um aviso pede para **não enviar arquivos nem páginas do livro**. Sem foto, a publicação usa a capa ilustrativa da SApólis, e nenhuma capa protegida é baixada.

3. **Prévia:** a publicação aparece como vai ficar, com a legenda "Informação verificada" e "Relato pessoal". Um aviso diz que ela fica só neste navegador. Daqui, a pessoa escolhe "Editar" ou "Publicar neste aparelho".

## Sugestões de escrita

- **Frases iniciais:** quatro opções ("Hoje eu descobri que…", "O que mais me surpreendeu foi…", "Isso me lembrou da aula de…", "Uma pergunta que ficou foi…"). Tocar coloca a frase no texto para o estudante completar.
- **Perguntas-guia:** duas por tipo, só como orientação.
- **Sem texto pronto:** nenhum relato é gerado automaticamente. Uma frase inicial sozinha não é aceita.

## Validação

- Relato com 10 a 600 caracteres.
- O primeiro campo com erro recebe o foco e `aria-invalid`, e a mensagem é anunciada com `role="alert"`.
- Se o lugar veio de um **exemplo demonstrativo**, a pessoa precisa marcar "Confirmo que este é o lugar".

## Fotos

- **Validação:** só imagens, até 25 MB.
- **Tamanho:** a foto é reduzida para no máximo 1280 px e salva em JPEG com qualidade 0,85.
- **Onde fica:** no **IndexedDB** (`sapolis-cv` → `img`), nunca no localStorage.
- **Sem IndexedDB:** a publicação sai sem a foto, e a pessoa é avisada.
- **Foto do Vision:** quando ela veio da câmera, aparece o botão "Usar a foto da câmera". A foto nunca é anexada sem o toque.

## Depois de publicar

- A publicação aparece no topo de "Para você".
- A ilha confirma: "Agora você pode revisitar esse conhecimento quando quiser!"
- Uma notificação local é registrada, e as conquistas são verificadas.
- Para excluir, use o menu "⋯" → Excluir publicação, com confirmação. A exclusão apaga o texto, os comentários e a foto.
