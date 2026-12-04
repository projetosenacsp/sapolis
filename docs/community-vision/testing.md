# Testes

São testes automatizados no Chrome sem janela, dentro do roteiro do Lab (bloco "Comunidade Vision"). Resultado em 03/12/2026: **302 de 302** no roteiro do Lab e **48 de 48** no teste completo do site, sem erros de JavaScript.

## Fluxos

| Fluxo | O que é verificado |
|---|---|
| **A · Descoberta → compartilhar** | 1. O botão aparece na descoberta. 2. O editor abre com o lugar. 3. Aparece "Sugestão demonstrativa — confirme o local", e sem confirmar não avança. 4. A frase inicial sozinha não basta. 5. A prévia separa a informação verificada do relato. 6. A publicação vai para o topo com "Só neste aparelho". 7. A conquista dá +30 XP. 8. A notificação local aparece. 9. "Voltar" retorna à descoberta. |
| **B · Feed** | Curtir soma 1 e não dá XP. Descurtir volta ao número anterior. Comentar e excluir só o próprio comentário. Salvar mostra a mensagem da Lumiri e aparece em "Minhas descobertas salvas". |
| **C · Publicar leitura** | 3 tipos. O aviso sobre arquivos do livro aparece. A foto vai para o IndexedDB e não para o localStorage. A foto aparece no post, que entra em Leituras. A conquista "Leitor Curioso" é dada. |
| **D · Perfil** | O selo de perfil fictício aparece. Seguir mostra as publicações em "Seguindo". Deixar de seguir esvazia o filtro. |
| **E · Lugares → mapa → lição** | Detalhes com a informação verificada e as publicações do lugar. O mapa do Vision abre, e "Voltar" retorna ao lugar. A lição abre, e o progresso pedagógico é registrado. |
| **F · Persistência** | Depois de reler o localStorage, as publicações, curtidas e salvas continuam lá. |

## Casos-limite e regras

- Os 5 filtros trazem resultados diferentes e corretos. "Seguindo" vazio mostra um estado honesto.
- O indicador fica sob o filtro ativo.
- Busca sem acento, por lugar, e sem resultado.
- O menu de uma publicação alheia não tem "excluir". Denunciar oculta, e bloquear esconde o perfil.
- Excluir pede confirmação e apaga o texto e a foto.
- Compartilhar não envia link.
- O perfil é privado, e as conquistas são pedagógicas. As notificações vêm só de eventos locais e são marcadas como vistas.
- Nenhum `backdrop-filter`. Superfícies sólidas (#17131E no escuro, branca no claro). Nada passa da largura da tela.
- "Apagar meus dados" limpa tudo.
- As 5 abas e o Vision (câmera, mapa, como funciona) continuam intactos.

## Conferência visual

Capturas a 320, 390 e 430 px, nos modos claro e escuro, de feed, publicação, editor, prévia, perfil e lugar.

## Pendências honestas

- **Aparelhos reais:** testar `navigator.share`, o seletor de fotos e o IndexedDB em Android e iOS. No Safari em aba privada, o IndexedDB pode estar indisponível, e aí a publicação sai sem foto, com aviso.
- **Leitor de tela:** fazer uma revisão manual com NVDA ou VoiceOver.
