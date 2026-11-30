# Privacidade, segurança e permissões

O público inclui estudantes do Ensino Médio, que em geral são menores de idade. Por isso valem a LGPD (art. 14, sobre o melhor interesse de crianças e adolescentes) e o cuidado redobrado.

## Papéis

| Papel | Pode |
|---|---|
| Estudante | Entrar em turma por convite; participar; criar desafios privados entre amigos; ver o próprio progresso |
| Professor | Criar e publicar missões; gerir as próprias turmas; ver as respostas da própria turma |
| Administrador da escola (futuro) | Validar professores |

Um estudante **não** publica em nome de professor nem vê dados de turmas das quais não faz parte. Essas regras são aplicadas no banco (RLS), não só na interface.

## Regras
- **Salas e turmas são privadas por padrão.**
- **Convites** têm código com validade (2 h ao vivo, 7 dias para turma) e podem ser revogados.
- **Nomes:** apenas um apelido é exibido a colegas. Não pedir nome completo, CPF, endereço ou foto.
- **Arquivos enviados:**
  - privados, acessíveis só pelo professor dono;
  - apenas PDF e PPTX, com até 20 MB, validados pelo tipo real do arquivo;
  - podem ser excluídos a qualquer momento.
  - **Não** são usados para treinar modelos sem base legal e autorização.
- **Moderação:** sem chat livre; só frases rápidas. Botão de denúncia em qualquer conteúdo gerado por estudante.
- **Exclusão de conta** apaga os dados pessoais. Os resultados agregados da turma ficam anônimos.
- **Termos e consentimento:**
  - texto claro e curto antes do cadastro;
  - responsável legal quando exigido;
  - revisão jurídica antes de abrir para escolas.
- **Segredos:** chaves de IA e do banco ficam só em variáveis de ambiente do servidor, nunca no repositório nem no navegador.

## O que continua local
Progresso individual, preferências e rascunhos do modo sem backend ficam no `localStorage`, como hoje.
