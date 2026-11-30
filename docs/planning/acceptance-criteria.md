# Critérios de aceite

## Gerais (valem para toda entrega)

1. **Regras absolutas respeitadas.** Ver [LEIA-PRIMEIRO.md](../LEIA-PRIMEIRO.md).
2. **Progresso preservado.** Um perfil de teste preenchido (XP, dias, conquistas, rascunhos) continua idêntico depois da mudança.
3. **Sem regressão.** O roteiro completo passa:
   - primeiro acesso;
   - 5 abas;
   - 8 rotas e lição de História;
   - 5 missões e Monte a Fórmula;
   - XP sem duplicação;
   - Redação e Conexões;
   - Vision com mapa, câmera liberada e câmera negada;
   - Perfil;
   - 3 modos de aparência;
   - nenhuma imagem quebrada;
   - nenhum erro de JS.
4. **Responsivo.** Sem sobreposição nem rolagem horizontal em 320, 360, 390, 430, 768 e 1280 px.
5. **Acessível.** Foco visível, Esc fecha camadas e contraste AA nos 3 modos.
6. **Honesto.** Nada demonstrativo sem rótulo na própria tela. O relatório de teste mostra os resultados reais e lista o que não foi testado.
7. **Publicável.** `index.html`, `capas/`, as artes da raiz e `vercel.json` intactos. Nenhum segredo no repositório.

## Específicos

| Item | Aceito quando |
|---|---|
| D1 | Perfil novo mostra 0 XP, 0 dias e nenhuma revisão. Perfil antigo mantém os valores. Telas sem dados mostram estado vazio sem erro. |
| D2 | Nenhuma notificação cita usuário inexistente após 60 s parado. |
| C5 | O pódio mostra o selo "Demonstrativo" visível sem rolar. |
| D3 | A cena do Monte a Fórmula mostra arte em todas as fórmulas. Todo `<use href>` aponta para um símbolo existente. |
| D4 | Sem apelido, a saudação é neutra. Com apelido, ele aparece em saudações, ranking e tutorial. O apelido fica só no `localStorage`. |
| C1 | Um item errado hoje aparece como "amanhã" e, no dia seguinte, como "hoje". Itens antigos continuam na lista. |
| Jogos | Cada erro tem explicação de no máximo 20 palavras. Cada jogo é concluível só com teclado. |
| Higgsfield | Nenhuma geração sem autorização explícita de créditos. A arte gerada é original e segue o capítulo 06. |
