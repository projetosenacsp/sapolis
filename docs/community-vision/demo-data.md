# Dados de demonstração

Estão em `ui/cvision-data.js` e ficam só no código: não são gravados no navegador.

| Entidade | Quantidade | Observação |
|---|---|---|
| Perfis | 4 | Fictícios, com o selo "Perfil fictício" |
| Publicações | 7 | 3 de lugar, 2 de aprendizado e 2 de leitura. Os relatos foram escritos pela equipe e aparecem como "Relato (exemplo)". |
| Curtidas | 9 | Só entre os perfis fictícios. O contador soma essas curtidas e a sua. |
| Comentários | 3 | Dos perfis fictícios, com o selo |

## Regras

- **Informação dos lugares:** a parte verificada vem do catálogo `PL`. Os relatos não afirmam fatos novos sobre os lugares.
- **Leituras:** *O Cortiço* (Aluísio Azevedo, 1890) e *Dom Casmurro* (Machado de Assis, 1899), ambas em domínio público. O app guarda só o título, o autor, o ano e o tema. Nenhum arquivo do livro é incluído, e a capa é ilustrativa.
- **Horário:** é relativo ao primeiro acesso à Comunidade Vision ("há 2 h", "ontem").
- **Sem pessoas simuladas:** nenhum perfil interage "ao vivo" e nenhuma notificação vem de perfis fictícios.

## Substituir pelos dados reais

Troque `PROFILES`, `DEMO_POSTS`, `DEMO_LIKES` e `DEMO_CMTS` pela leitura do servidor (veja [backend-roadmap](backend-roadmap.md)). A interface não precisa mudar.
