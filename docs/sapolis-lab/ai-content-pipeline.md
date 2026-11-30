# Pipeline de IA: do material à missão

**Situação:** **não implementado.** Depende de servidor e de chave de API. Ver [architecture.md](architecture.md).

## Regras inegociáveis
1. **A IA só cria rascunhos.** Nada é publicado sem aprovação explícita do professor responsável.
2. **Não inventar.** Cada atividade cita a origem (página ou slide). Conteúdo que não veio do material é marcado como **"Complementar"**.
3. **Avisar o que não foi lido.** Gráficos, imagens ou trechos ilegíveis são listados como "não interpretado" ou "interpretação incerta".
4. **Sem chave no navegador.** A chamada à IA acontece numa função de servidor, como as Vercel Functions.
5. **Sem treinar modelos com os materiais enviados.** Usar um provedor e configurações que não retenham os dados para treino, verificando os termos do provedor escolhido.
6. **Gerar texto não é criar um jogo.** A IA só preenche **dados** de mecânicas já implementadas e testadas. Ver [activity-types.md](activity-types.md).

## Etapas

| Etapa | Entrada | Saída |
|---|---|---|
| 1. Leitura | Arquivo | Texto por página ou slide, títulos, lista do que não foi lido |
| 2. Compreensão | Texto | Disciplina, tema, objetivos, conceitos, relações, dificuldades prováveis |
| 3. Planejamento | Compreensão + configuração do professor | De 4 a 6 etapas, cada uma com a mecânica mais adequada (não só múltipla escolha) |
| 4. Geração | Plano | JSON validado por esquema para cada atividade |
| 5. Verificação | JSON | Checagens automáticas (descritas abaixo) |
| 6. Revisão humana | Rascunho | O professor edita, remove, reordena e aprova |

**Checagens da etapa 5:**
- a resposta existe entre as opções;
- a ordem cronológica é coerente com as datas;
- cada atividade cita a origem;
- não há etapa vazia.

## Formato de uma atividade (proposta)

```json
{
  "id": "atv_7f3a",
  "tipo": "conecte",
  "objetivo": "Relacionar industrialização e urbanização",
  "instrucao": "Conecte os conceitos.",
  "dados": { "pares": [["Industrialização", "Migração campo-cidade"]] },
  "explicacoes": { "Industrialização|Migração campo-cidade": "Fábricas atraíram trabalhadores do campo." },
  "criterios": "Todas as ligações corretas",
  "origem": [{ "tipo": "slide", "n": 4 }],
  "complementar": false,
  "dificuldade": "media"
}
```

## Falhas
- **Sem servidor configurado:** "Sugestões automáticas indisponíveis. Crie manualmente."
- **IA com erro ou tempo esgotado:** tentar de novo e manter a configuração.
- **JSON inválido:** a etapa é descartada com aviso, e nunca é exibida "quebrada".
- **Conteúdo insuficiente:** sugerir colar mais texto.

## Custos
A cobrança é por uso da API de IA, proporcional ao tamanho dos materiais. Defina um teto mensal no provedor antes de liberar para turmas. A estimativa depende do provedor e do modelo escolhidos na Fase 6.
