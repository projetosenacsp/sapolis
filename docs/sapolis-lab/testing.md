# Testes e critérios de aceite

Os resultados são relatados como saíram, incluindo falhas e o que não foi testado.

## Regressão (toda fase)
O roteiro completo existente precisa continuar passando:
- primeiro acesso;
- abas;
- rotas;
- jogos;
- XP sem duplicação;
- Vision;
- Perfil;
- modos de aparência;
- imagens;
- nenhum erro de JS.

O progresso de um perfil já preenchido não pode mudar.

## Fluxos por fase

| Fluxo | Fase em que pode ser testado |
|---|---|
| Comunidade: trocar Missões, Equipes e Evolução; ranking com selo "Demonstrativo" | 2 |
| Missão demonstrativa individual do começo ao fim, com XP uma vez só | 2 e 4 |
| Estúdio: enviar PDF e PPTX reais → ler → configurar → editar manualmente → salvar rascunho → testar | 3 |
| Arquivo inválido, grande, escaneado, cancelado, com conteúdo insuficiente | 3 |
| Três mecânicas por toque, mouse e **só teclado** | 4 |
| Professor: login → criar → publicar → compartilhar → ver resultados | 5 |
| Estudante: entrar com código → participar → concluir → evolução | 5 |
| Sala inexistente, código expirado, sem permissão, turma não autorizada | 5 |
| Conexão interrompida e reconexão em 2 aparelhos reais | 5 e 7 |
| IA: gerar a partir de um material real; IA indisponível; JSON inválido | 6 |
| Equipe: papéis, contribuições, mosaico sincronizado em 2 ou mais aparelhos | 7 |

## Visual
- Larguras: 320, 375, 390, 430, 768 e 1280 px.
- Modo claro e modo escuro roxo.
- Movimento reduzido.
- Contraste AA.
- Nenhum conteúdo cortado.

## Ferramentas
- Chrome headless com servidor HTTP local (roteiro existente, ampliado).
- Aparelhos reais para tempo real e Safari iOS, ainda não testados.
