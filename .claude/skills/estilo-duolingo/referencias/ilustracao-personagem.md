# Ilustração e personagem

As regras marcadas **[Fato]** vêm dos artigos da Duolingo, listados em [estudo-duolingo.md](estudo-duolingo.md). As demais são propostas nossas.

## Mascote do app (criar um próprio, nunca uma coruja verde)

### Processo
1. **Defina a espécie, ou objeto, e a cor fixa** ligadas ao tema do app. Elas nunca mudam. [Fato]
2. **Comece pela silhueta.** Ela precisa ser atraente e reconhecível em preto sólido, a 32 px. Itere a forma antes de qualquer detalhe. [Fato]
3. **Construa com formas geométricas:** círculo, pílula, gota, meia-lua. [Fato]
4. **Aplique os 4 traços do estilo:**
   - formas geométricas;
   - olhos grandes e expressivos;
   - corpo com formato único;
   - mãos ou pés separados do corpo, como se flutuassem. [Fato: são os traços do Duo aplicados ao elenco]
5. **Use pose em ¾ de giro**, com perspectiva feita por pequenas assimetrias (por exemplo, um olho um pouco menor), sem 3D. [Fato]
6. **Ponha brilho nos olhos**: um pequeno círculo branco no canto superior da pupila. [Fato]
7. **Mostre a personalidade em 1 palavra**, por exemplo "curioso", "exagerado" ou "calmo". Toda pose e animação reforça essa palavra.

### Expressões mínimas (proposta)
Cada expressão é um estado real do app:

| Estado | Quando aparece |
|---|---|
| Neutro, parado | Pisca e balança |
| Animado | Acerto |
| Comemorando | Fim de lição |
| Encorajador | Erro, nunca triste com o usuário |
| Pensativo | Carregando |
| Confuso | Erro de rede |
| Dormindo ou ansioso | Ofensiva em risco: leve, sem culpa |
| Marco | Transformação especial, como a fênix do Duo: um "power-up" do personagem |

### Elenco (opcional)
- **Pessoas modernas e peculiares**, ligadas ao tema real do app. Nada de fantasia sem relação, como vikings ou alienígenas. [Fato]
- **Mesma linguagem de formas do mascote.** [Fato]
- **Diversidade com cuidado:**
  - pesquise representações positivas;
  - evite formas que carreguem estereótipo (por exemplo, o tronco redondo pode ler como "barrigudo");
  - consulte pessoas da comunidade retratada. [Fato: caso Vikram]
- **Significado das formas** [Fato]:
  - círculo é amigável, mas pode ler como mole;
  - quadrado é forte, mas pode ler como rígido;
  - pílula é um meio-termo.

## Ilustrações de conteúdo

- **Mínimo de detalhe que deixe o objeto óbvio.** Teste: alguém reconhece o objeto em 1 segundo? [Fato]
- **Poucas formas vetoriais** e sem contorno preto. As formas são separadas por cor. [Fato: vetor e poucas formas; Observação: sem contorno]
- **Exagero dos detalhes-chave** quase até a caricatura, com ritmo de tamanhos variados. [Fato]
- **Conte uma história.** Em vez de "uma pessoa com camisa", mostre "alguém apaixonado por uma camisa ridícula". [Fato]
- **Espaço negativo branco** ao redor. A arte não encosta nas bordas. [Fato]
- **Linhas e ângulos levemente girados** para guiar o olhar. [Fato]
- **Sombreamento:**
  - uma única sombra plana, mais escura da mesma cor, num lado;
  - um brilho branco pequeno no lado oposto;
  - sem degradê realista. [Observação]
- **Paleta da ilustração:** as cores vivas da interface mais tons de pele variados, sem cinza "sujo".
- **Contexto cultural real:** comida, festas e lugares ligados ao tema. [Fato]

## Ícones e medalhas

- **Formas cheias e arredondadas**, com 2 tons da mesma cor (base e sombra) e um brilho.
- **Medalhas de conquista:** forma (escudo, hexágono, círculo), número de nível e cor por categoria.

## Formato técnico

- **SVG** para ícones e ilustrações planas.
- **Rive** ou **Lottie** para personagens animados com estados (parado, acerto, erro, fala).
  - [Fato] A Duolingo usa Rive com máquina de estados e estados de boca separados do corpo.
- **Sem ferramenta de animação**, use SVG com CSS. Animação parada sutil: piscar a cada 3 a 5 s e "respirar" com escala de 1 a 1,02.
- **Leveza:** arquivos pequenos. Não use vídeo para animar personagem. [Fato]

## Geração de imagem por IA (se for usada)

- Use uma ficha de referência do mascote: silhueta, cor e 3 vistas. Mantenha a consistência entre as imagens.
- Prompt base:
  > "ilustração vetorial plana, formas geométricas arredondadas, sem contorno, cores vivas saturadas, sombra plana de um tom, pequeno brilho, fundo branco, personagem com olhos grandes, estilo amigável de app educacional"
- **Nunca** peça "estilo Duolingo" nem "como o Duo", para não gerar algo derivado da marca.
- Revise cada imagem: silhueta, cores do token e nenhum elemento parecido com a coruja.
