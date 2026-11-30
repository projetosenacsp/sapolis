# 12 · Diretrizes de implementação

## Objetivo
Mudar o código sem quebrar o que funciona e sem perder o progresso dos estudantes.

## Princípios
- **Arquivo único:** `index.html` com Tailwind CDN e JS nativo. Não migrar para React ou Next sem aprovação.
- **Mudanças pequenas e verificáveis**, cada uma com teste.
- **Dados do estudante são sagrados.** A chave `sapolis3` nunca é apagada nem reescrita por migração.

## Regras de comportamento (código)
- **Estado global** em `S`, salvo com `save()`. Campo novo leva valor padrão na leitura, por exemplo `S.nome ??= ''`, sem apagar o resto.
- **Primeiro acesso** pela máquina `getInitialFlow()`, `flowAdvance()` e `flowGo()`. Não abrir camadas por fora dela.
- **Ações** por `data-a` no objeto `A`. Botão novo usa o mesmo padrão.
- **XP** só com `award()`, com um id único por conquista.
- **Funções demonstrativas** levam `tBeta()` ou um selo equivalente na própria tela.
- **CSS:** antes de mudar um token, procurar todas as redefinições de `:root` (são várias).
- **Nada de segredos no repositório**: sem chaves, tokens ou senhas.
- **Câmera e localização** só ao toque, nunca no tutorial. A foto nunca é guardada.

## Tokens
Os tokens são definidos uma vez, em `:root`. Ver os capítulos 02, 04 e 07.

## Exemplos
Corrigir D1 (dados fictícios): mudar só `fresh()`, que já só roda quando não há dados salvos. Quem já usa não é afetado.

## Contraexemplos
- "Limpar" o `localStorage` para testar em produção.
- Reescrever a Biblioteca para mudar um raio.

## Testes
1. Servir por HTTP local: `python -m http.server 8080`.
2. Testes automatizados em Chrome headless. O roteiro está no histórico do projeto e deve virar `tests/` se aprovado.
3. Verificar:
   - fluxo de primeiro acesso completo;
   - cada aba;
   - cada jogo até o fim;
   - XP sem duplicação;
   - câmera liberada e negada;
   - os 3 modos de aparência;
   - as 6 larguras;
   - nenhuma imagem quebrada;
   - nenhum erro de JS.
4. Relatar o resultado real, inclusive as falhas.

## Acessibilidade
Ver o capítulo 10.

## Responsividade
Ver o capítulo 11.

## Critérios de aceite
- Toda entrega lista os testes feitos, os resultados e o que não foi testado.
- O progresso de um perfil já existente continua igual depois da mudança, verificado com um perfil de teste preenchido.
