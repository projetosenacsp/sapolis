# Motion design do Lab

As animações usam os tokens existentes:

| Token | Curva |
|---|---|
| `--ease-out` | `cubic-bezier(.23,1,.32,1)` |
| `--sp` | `cubic-bezier(.32,1.2,.5,1)` |

## Animações

| # | Momento | Animação | Duração |
|---|---|---|---|
| 1 | Entrada da Comunidade | Cartões aparecem em sequência (sobem 12 px e ganham opacidade), com 60 ms entre um e outro. **Só na primeira entrada da sessão.** | 240 ms cada |
| 2 | Leitura do material | Cartão do arquivo entra; a barra segue a **leitura real**, página por página; Lumiri curiosa | Real |
| 3 | Missão montada | Cartões das etapas surgem em sequência e se encaixam numa trilha que pode ser reordenada | 200 ms cada |
| 4 | Conectar conceitos | Linha desenhada com `stroke-dashoffset`; brilho violeta curto no acerto | 260 ms |
| 5 | Montagem | Peça desliza até o espaço e encaixa com mola leve (`--sp`) | 220 ms |
| 6 | Mosaico | A nova peça surge com escala de 0,85 para 1 e uma luz suave | 300 ms |
| 7a | Acerto | Cor de confirmação, pulso de escala de 1 para 1,03 e Lumiri animada | 200 ms |
| 7b | Erro | Borda discreta, explicação e botão "Corrigir". **Sem tremor forte.** | 160 ms |
| 8 | Conclusão | Lumiri, contagem de XP e conquista quando houver. O botão "Continuar aprendendo" fica visível desde o início. | Até 1,2 s |

## Regras
- **Movimento reduzido:** respeitar `prefers-reduced-motion` e `S.set.reduce`, trocando tudo por fade de no máximo 150 ms.
- **Sem animação contínua**, exceto o leve brilho do botão principal, que já existe.
- **Som:** nunca automático; usa `FX` (Web Audio) e respeita `S.set.sound`.
- **Desempenho:** animar só `transform` e `opacity`. Testar em celular de entrada.
