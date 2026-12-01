# 08 · Som e vibração

## Objetivo
Reforçar acerto, erro, progresso e conclusão com uma identidade sonora própria, a do **Lumiri Sound Pack**, sem incomodar e sem empilhar sons.

## Implementação

- **Código:** `audio/sons.js`, carregado depois de `motion/motion.js`.
- **Arquivos:** `assets/sapolis/sounds/`, 10 MP3 copiados do pacote **sem nenhuma alteração** (os hashes SHA-256 conferem com o zip). O zip original fica na raiz do projeto.
- **Contexto de áudio próprio**, separado das Trilhas Sonoras: um efeito nunca pausa nem corta a música. Não há ducking (abaixar a música durante um efeito); isso depende de autorização.

## Mapa evento → arquivo

| Evento | Arquivo | Prioridade | Volume relativo |
|---|---|---|---|
| Toque leve (`FX.tap`) | `ui_toque_suave.mp3` | 1 | Baixo (0,32) |
| Seleção, encaixe, ligação (`FX.snap`, `FX.link`) | `ui_selecao.mp3` | 1 | Baixo (0,32) |
| Resposta certa (`FX.res(true)`, `FX.play('ok')`) | `resposta_correta.mp3` | 2 | 0,72 |
| Resposta errada (`FX.res(false)`, `FX.play('bad')`) | `resposta_incorreta.mp3` | 2 | 0,72 |
| Aviso novo durante o uso (`notify`) | `notificacao.mp3` | 2 | 0,60 |
| XP real ganho (`reward`, chamado por `award`) | `xp_ganho.mp3` | 3 | 0,80 |
| Missão do Lab concluída | `missao_concluida.mp3` | 4 | 0,85 |
| Conquista de equipe | `conquista_equipe.mp3` | 4 | 0,85. Ainda **sem uso**: missões em equipe dependem do backend. |
| Fim de minijogo (`FX.done`) | `vitoria_final.mp3` | 5 | 0,85 |
| Subida de nível | `nivel_alcancado.mp3` | 5 | 0,85. **Substitui** o XP na mesma transação. |

O pódio da Comunidade continua com o som sintético que já tinha, porque nenhum arquivo do pacote corresponde a "ranking".

## Regras
1. **Um som por transação.** Pedidos que chegam juntos, em até ~70 ms, viram um só: o de maior prioridade. Por exemplo, acerto + XP + vitória tocam só a vitória.
2. **Som importante não é interrompido por som menor.** Enquanto um efeito toca (durante a duração útil dele), pedidos de prioridade menor são ignorados.
3. **Sem repetição em rajada.** Cada som tem um intervalo mínimo: 120 ms nos toques e de 0,5 a 2 s nos demais.
4. **Nível substitui XP.** Na ilha dinâmica, o texto vira "Level N alcançado · …".
5. **Avisos:** só tocam para avisos novos durante o uso. Não tocam no carregamento, nem no "Level up" (que já tem som), nem no aviso demonstrativo.
6. **Nada antes da primeira interação** (exigência dos navegadores).
7. **Mudo e volume:** Perfil › **Sons** desliga todos os efeitos. Perfil › **Volume dos efeitos**, de 0 a 100% (padrão 80%), não altera as Trilhas.

## Normalização (medida, sem editar os arquivos)
A medição foi feita no navegador, decodificando cada MP3.

- O volume médio (RMS) variava de −27,6 a −15,7 dBFS. O código aplica um ganho por arquivo para levar todos a cerca de −20 dBFS. Exemplos: `vitoria_final` +7,6 dB, `nivel_alcancado` −4,3 dB.
- Os arquivos de 5,48 s têm de 2,8 a 4 s de silêncio no final. O som útil dura de 1,5 a 2,6 s, por isso **não foi preciso criar versões aparadas**.

| Arquivo | Duração útil | RMS medido |
|---|---|---|
| ui_toque_suave | 0,51 s | −19,8 dBFS |
| ui_selecao | 0,44 s | −19,2 dBFS |
| resposta_correta | 1,12 s | −16,5 dBFS |
| resposta_incorreta | 1,20 s | −18,8 dBFS |
| xp_ganho | 1,19 s | −19,3 dBFS |
| notificacao | 1,22 s | −19,1 dBFS |
| vitoria_final | 2,59 s | −27,6 dBFS |
| missao_concluida | 1,93 s | −24,3 dBFS |
| nivel_alcancado | 1,49 s | −15,7 dBFS |
| conquista_equipe | 2,12 s | −18,1 dBFS |

## Pendências honestas
- **Escuta humana:** a adequação do timbre de cada som **não foi verificada por audição**. Pela medição, `resposta_incorreta` desce cerca de uma oitava (combina com erro), mas a estimativa de tom é aproximada. Ouça os 10 antes de publicar.
- **Licença:** confirme a licença de origem dos arquivos antes de uso comercial, como pede o LEIA-ME do pacote.
- **Aparelhos reais:** testar latência e volume percebido em Android, iOS e desktop.

## Vibração
Continua como antes: `S.set.haptic`, só em aparelhos que suportam, com os mesmos padrões do `FX`.

## Testes automatizados (roteiro do Lab)
Todos passaram: os 10 arquivos carregam e decodificam; o mudo silencia; acerto e erro tocam; acerto + XP + vitória tocam um som só; o nível substitui o XP; o XP expande a ilha e conta até o valor real; o aviso toca; 5 toques rápidos viram 1 som; a missão usa `missao_concluida`; o efeito não para as Trilhas; o volume é salvo.
