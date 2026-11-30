# Missões em equipe, salas e Mosaico do Conhecimento

**Situação:** depende de backend com tempo real (Fases 5 e 7). **Não simular com `localStorage`**, porque ele não sincroniza aparelhos diferentes.

## Missão em Equipe
- Grupos de 2 a 5 pessoas, sempre dentro de uma turma ou sala autorizada.
- **Papéis complementares.** Exemplo:
  - Dados: analisa o gráfico;
  - Mapa: interpreta o mapa;
  - Organizador: ordena as evidências.

  Cada papel recebe só a sua parte.
- **Quadro coletivo:** as contribuições viram cartões no quadro, com o papel e o apelido de quem trouxe.
- **Conclusão coletiva:** a equipe monta a resposta final a partir dos cartões do quadro. Para concluir, cada papel precisa ter contribuído **e** a resposta precisa ser montada. Não basta todos clicarem em "pronto".

## Mosaico do Conhecimento
É o recurso original da SApólis.
- Um mapa de conceitos do tema, com as peças ocultas no começo.
- Cada etapa concluída por alguém da equipe revela uma peça, com animação curta, para todos os conectados.
- Completo, o mosaico mostra a síntese visual do tema, por exemplo a cidade industrial se formando.
- Fica salvo na equipe e aparece em Evolução, em "Conquistas colaborativas".

## Comunicação
- Só **frases rápidas**, sem chat livre:
  - "Concordo com essa ideia."
  - "Vamos revisar."
  - "Encontrei uma pista."
  - "Tenho outra hipótese."
- **Chat livre** só no futuro, com moderação, denúncia, controle do professor e registro. **Não incluir agora.**

## Salas

| Modo | Quem cria | Funcionamento |
|---|---|---|
| **Ao vivo** | Professor ou estudante autorizado | Código temporário de 6 caracteres, válido por 2 h. O organizador inicia, pausa, avança, reabre, encerra e vê respostas e dificuldades. |
| **No seu ritmo** | Professor | Prazo opcional. O estudante retoma de onde parou. O progresso é salvo no servidor. |
| **Entre amigos** | Estudante | Sala privada por convite. Não pode publicar em nome de professor nem acessar dados de turma. |

O cronômetro é opcional em todos os modos.

## Estados de erro
- Sala inexistente.
- Código expirado.
- Sala cheia.
- Sem permissão: "Peça o código ao seu professor".
- Conexão perdida: "Reconectando…", com reenvio das contribuições pendentes.
- Organizador saiu: a sala fica pausada.
