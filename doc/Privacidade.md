# Política de Privacidade e Proteção de Dados — Nexus Delivery

Transparência sobre como o **Nexus Delivery** coleta, utiliza, armazena e protege as informações de clientes e do estabelecimento.

> Este documento explica de forma clara e acessível o tratamento de dados do MVP, alinhado às boas práticas da Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
>
> A versão web pública desta política também está disponível em [`Privacidade.html`](https://nexusdelivery.github.io/ifoome/Privacidade.html) no rodapé do cardápio digital e na tela de finalização de pedido.

---

## 1. Dados pessoais coletados

Coletamos apenas os dados estritamente necessários para processar pedidos de alimentação e gerenciar o funcionamento do restaurante:

- **Clientes (no envio do pedido):** nome, telefone/WhatsApp, modalidade escolhida (entrega ou retirada), endereço de entrega (rua, número, bairro e complemento opcional — apenas quando a modalidade for *Entrega*), forma de pagamento, valor para troco (quando aplicável) e observações do pedido.
- **Armazenamento local opcional no navegador do cliente:** nome, telefone, endereço e preferência de entrega/pagamento podem ficar salvos localmente no próprio aparelho (`localStorage`) apenas para agilizar próximos pedidos, podendo ser apagados a qualquer momento pelo botão *"Limpar dados salvos"* na tela de finalização.
- **Proprietário / Administração:** e-mail da conta Google autorizada no Firebase Authentication e registro de verificação de acesso administrativo.

---

## 2. Finalidade da coleta

- **Identificação, preparo e entrega:** confirmar quem realizou o pedido, preparar os pratos corretamente e entregar no endereço informado (ou disponibilizar para retirada no balcão).
- **Comunicação de andamento:** utilizar o telefone/WhatsApp informado exclusivamente para contato sobre o pedido ou envio de atualização de status iniciada manualmente pelo cliente ou pelo restaurante.
- **Gestão operacional do restaurante:** exibir a fila de pedidos e calcular o resumo diário de vendas no painel administrativo.
- **Sem uso comercial paralelo:** não vendemos, alugamos ou compartilhamos dados pessoais com redes de anúncios, rastreadores publicitários ou terceiros alheios ao atendimento do pedido.

---

## 3. Quem pode acessar essas informações

- **Visitantes públicos:** visualizam apenas informações públicas do restaurante (nome, horário, endereço de retirada, taxa de entrega e pratos marcados como disponíveis). Visitantes **não** conseguem consultar pedidos de outros clientes.
- **Proprietário / Administradores autenticados:** somente contas autenticadas e autorizadas no painel administrativo têm permissão para listar pedidos, visualizar dados de contato/entrega dos pedidos recebidos, atualizar status e editar o cardápio.
- **Assistente de IA (quando ativo em servidor Node.js):** recebe somente o nome do prato, categoria e ingredientes principais para sugerir descrições do cardápio. Nenhum dado pessoal de cliente é enviado ao modelo de IA.

---

## 4. Medidas de proteção implementadas

- **Isolamento de leitura no banco (Firebase Firestore):** as regras de segurança (`firestore.rules`) bloqueiam leitura pública individual ou em lista da coleção `orders` e dos documentos internos em `adminSecurity` e `admins`.
- **Validação rigorosa de dados e regras de negócio:** o banco e a interface validam tipos, tamanhos máximos, modalidade de entrega, coerência de totais, disponibilidade de itens e transições válidas de status, impedindo exclusão ou alteração de pedidos já concluídos/cancelados.
- **Proteção de credenciais e chaves:** a senha administrativa do painel é armazenada apenas como hash criptográfico SHA-256 com *salt*. A chave de API de IA (`GEMINI_API_KEY`) permanece exclusivamente no servidor backend (`server.ts`), nunca sendo embutida no código enviado ao navegador.
- **Sanitização de erros e URLs:** mensagens exibidas na interface ocultam detalhes técnicos internos, e URLs de imagens são validadas para bloquear esquemas inseguros.

---

## 5. Configurações de segurança relevantes

- **Autenticação em duas camadas no painel:** login via Firebase Authentication (Google ou e-mail/senha) aliado à verificação da senha administrativa cadastrada pelo estabelecimento.
- **Consultas limitadas:** leituras no Firestore exigem limite máximo de documentos por consulta para prevenir enumeração massiva de registros.
- **Transporte criptografado:** toda a comunicação com Firebase e hospedagem em produção ocorre sob HTTPS.
- **Separação de segredos:** variáveis sensíveis de servidor utilizam `.env` local fora do controle de versão (`.gitignore`).

---

## 6. Pontos que ainda precisam de atenção

- **Substituição da senha provisória inicial:** antes de divulgar o sistema para operação comercial real, o proprietário deve definir uma senha administrativa forte e exclusiva na aba *Configurações* do painel.
- **Regras do Firebase Storage (`storage.rules`):** atualmente o envio de arquivos exige usuário autenticado (`request.auth != null`), pois regras do Storage não consultam bancos Firestore nomeados para validar papel administrativo. Recomenda-se manter a criação de usuários restrita ao proprietário.
- **Validação completa de múltiplos itens no Firestore:** pela limitação nativa da linguagem de regras do Firestore (ausência de laços de repetição), o servidor valida estruturalmente o primeiro item da lista de pedidos, enquanto a aplicação valida todos os itens antes do envio.
- **Configurações externas no Console do Firebase:** garantir que `firestore.rules` e `storage.rules` estejam publicadas, que o domínio de produção esteja listado em *Authorized domains* e que o serviço Storage esteja ativado no projeto.
- **Assistente de IA em hospedagem estática:** no GitHub Pages (sem servidor Node.js), o botão de IA exibe aviso amigável de indisponibilidade, mantendo o cadastro manual de pratos 100% funcional.
