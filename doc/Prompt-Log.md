# Prompt Log — Nexus Delivery

Este documento registra o histórico estruturado dos principais prompts executados durante o desenvolvimento do MVP **Nexus Delivery** para o desafio da **Kodie Academy**, desde a contextualização inicial até a conversão em PWA, correções finais e consolidação da documentação.

> **Critério de curadoria:** Foram registrados todos os prompts estruturais do desafio (`PROMPT 0` a `PROMPT 7`) e os prompts complementares da conversa que resultaram em melhorias funcionais, de usabilidade ou correções técnicas relevantes no sistema. Perguntas pontuais de esclarecimento sem impacto direto no código ou nos entregáveis (como dúvidas sobre hospedagem estática no GitHub Pages vs. Vercel/localhost e exportação da pasta `.github`) foram desconsideradas para manter o registro objetivo.

---

## Sumário dos Prompts Registrados

| Ordem | Identificação | Categoria | Responsável |
| :--- | :--- | :--- | :--- |
| 1 | **PROMPT 0** — Contextualização do Projeto | Estrutural | `[Mácio Magalhães]` |
| 2 | **PROMPT 1** — Product Owner | Estrutural | `[Larissa Vitoria Da Silva]` *(Product Owner)* |
| 3 | **PROMPT 2** — UX/UI Designer | Estrutural | `[Tatiane Messias]` *(UX/UI Designer)* |
| 4 | **Prompt Complementar 2.1** — Reestruturação Visual com Base em Arquivo HTML | Evolução de UX/UI | `[Tatiane Messias]` *(UX/UI Designer)* |
| 5 | **PROMPT 3** — AI Builder | Estrutural | `[Renato Costa de Oliveira]` *(AI Builder)* |
| 6 | **PROMPT 4** — Tech Lead | Estrutural | `[Mácio Magalhães]` *(Tech Lead)* |
| 7 | **Prompt Complementar 4.1** — Som nas Notificações | Melhoria de Usabilidade | `[Mácio Magalhães]` |
| 8 | **PROMPT 5** — QA e Privacidade | Estrutural | `[Larissa Vitoria Da Silva]` *(QA e Privacidade)* |
| 9 | **PROMPT 6** — Conversão em PWA e Botão de Instalação | Evolução de Produto | `[Renato Costa de Oliveira]` |
| 10 | **Prompt Complementar 6.1** — Correção de WebSocket (Vite/Dev) | Correção Técnica | `[Mácio Magalhães]` |
| 11 | **PROMPT 7** — Criação do Prompt Log e Linkagem dos Docs | Documentação Final | `[Mácio Magalhães]` |

---

## 1. PROMPT 0 — Contextualização do Projeto Nexus Delivery

- **Categoria:** Prompt Estrutural (Alinhamento Inicial)
- **Responsável:** `[Mácio Magalhães]`
- **Resumo do objetivo e entregas:** Apresentação do problema de pequenas marmitarias, definição da persona principal (**Seu Raimundo**), delimitação do escopo do MVP e criação inicial do [`README.md`](../README.md) como referência central de contexto.

```text
PROMPT 0 — CONTEXTUALIZAÇÃO DO PROJETO Nexus Delivery
Antes de iniciar qualquer desenvolvimento, leia atentamente as instruções a seguir e compreenda o propósito do projeto.
1. Contexto
Estamos desenvolvendo o Nexus Delivery, uma aplicação web voltada para pequenos restaurantes, marmitarias e estabelecimentos que atualmente recebem pedidos principalmente pelo WhatsApp, sem possuir um cardápio digital ou um sistema organizado para administrar suas vendas.
Este projeto faz parte de um desafio prático de desenvolvimento de um MVP funcional com auxílio de inteligência artificial, promovido pela Kodie Academy.
O desenvolvimento será realizado em equipe, com responsabilidades distribuídas entre Product Owner, UX/UI Designer, AI Builder, Tech Lead e QA/Privacidade.
Você será utilizado como ferramenta de desenvolvimento ao longo de várias etapas. Portanto, é fundamental manter a coerência entre as funcionalidades, a identidade visual e a arquitetura do projeto.
2. Problema que queremos resolver
Pequenos restaurantes frequentemente enfrentam dificuldades para organizar pedidos recebidos por mensagens.
Isso pode provocar:
* Pedidos esquecidos ou registrados incorretamente.
* Dificuldade para acompanhar o andamento dos pedidos.
* Falta de organização do cardápio.
* Dificuldade para calcular o total vendido no dia.
* Dependência de anotações manuais.
O Nexus pretende simplificar essa rotina, oferecendo uma ferramenta digital acessível e fácil de utilizar.
3. Persona principal
Seu Raimundo: proprietário de uma pequena marmitaria que vende aproximadamente 60 marmitas por dia.
Atualmente, recebe pedidos pelo WhatsApp, anota as informações manualmente e precisa administrar sozinho a produção e as entregas.
Não possui muita familiaridade com sistemas administrativos complexos e precisa de uma solução que possa utilizar diretamente pelo celular, inclusive durante os horários de maior movimento da cozinha.
A pergunta central que deverá orientar nossas decisões é:
"Seu Raimundo consegue utilizar o sistema sozinho no celular, com a cozinha cheia?"
4. Objetivo do produto
Desenvolver uma aplicação web responsiva que permita ao proprietário administrar seu cardápio, receber pedidos de clientes, acompanhar o andamento das entregas e consultar um resumo das vendas.
O sistema deverá possuir duas áreas principais:
Área administrativa:
Utilizada pelo proprietário para cadastrar produtos, administrar pedidos, acompanhar indicadores e configurar o estabelecimento.
Área pública:
Utilizada pelos clientes para consultar o cardápio e realizar pedidos sem precisar criar uma conta.
5. Funcionalidades essenciais do MVP
O projeto deverá priorizar as seguintes funcionalidades:
1. Cardápio digital editável pelo proprietário.
2. Página pública para realização de pedidos.
3. Painel administrativo para acompanhar pedidos e atualizar seus status.
4. Resumo diário contendo a quantidade de pedidos e o total vendido.
Os pedidos deverão possuir, no mínimo, os seguintes status:
* Recebido.
* Em preparo.
* Saiu para entrega.
Também poderá existir a opção de confirmar, concluir ou cancelar pedidos, desde que isso não prejudique a simplicidade do sistema.
6. Funcionalidade opcional de inteligência artificial
O sistema poderá contar com um assistente de IA capaz de gerar descrições comerciais para os pratos.
O proprietário deverá informar o nome do prato e seus ingredientes. A IA deverá sugerir uma descrição que poderá ser revisada e editada antes da publicação.
Essa funcionalidade é complementar e não poderá comprometer o funcionamento das funcionalidades principais.
7. Diretrizes gerais
Durante todo o desenvolvimento:
* Priorize simplicidade, beleza e funcionalidade.
* Desenvolva uma experiência que funcione muito bem em celulares.
* Utilize português brasileiro em todos os textos da interface.
* Evite funcionalidades desnecessárias e excesso de informações.
* Não transforme o projeto em uma plataforma complexa de delivery.
* Mantenha uma identidade visual consistente em todas as telas.
* Priorize soluções acessíveis e que não exijam contratação imediata de serviços pagos.
* Preserve as funcionalidades já desenvolvidas nas etapas anteriores.
* Não substitua partes funcionais do sistema sem necessidade.
* Antes de fazer alterações, analise o estado atual do projeto.
8. Limites do escopo
O objetivo é entregar um MVP funcional.
Não precisamos inicialmente de:
* Aplicativo mobile nativo.
* Rastreamento de entregadores em tempo real.
* Integração com plataformas externas de delivery.
* Pagamentos online.
* Sistema de gestão financeira completo.
* Programa de fidelidade.
* Integração oficial com a API do WhatsApp.
O WhatsApp poderá ser utilizado como canal complementar para comunicação e encaminhamento dos pedidos.
9. Diretriz para as próximas etapas
ATENÇÃO: O desenvolvimento será realizado ao longo de outros cinco prompts estruturados, que serão enviados posteriormente, além de possíveis solicitações de ajustes durante o processo.
Cada prompt será responsável por uma etapa específica, relacionada às atribuições de um profissional de tecnologia.
A sequência prevista será:
* Prompt 1: Product Owner.
* Prompt 2: UX/UI Designer.
* Prompt 3: AI Builder.
* Prompt 4: Tech Lead.
* Prompt 5: QA e Privacidade.
As etapas serão executadas sequencialmente, sempre no mesmo projeto.
É fundamental preservar o trabalho anterior e compreender que as funcionalidades serão acrescentadas gradualmente.
10. Sua primeira tarefa
Neste momento, NÃO desenvolva a aplicação.
Crie exclusivamente um arquivo README.md contendo a documentação inicial do projeto.
O documento deverá apresentar:
* Nome e descrição do projeto.
* Problema que pretendemos resolver.
* Persona principal.
* Objetivo da aplicação.
* Funcionalidades previstas para o MVP.
* Funcionalidade opcional de IA.
* Descrição das duas áreas do sistema.
* Limites do escopo.
* Etapas previstas para o desenvolvimento.
Organize o documento de maneira profissional, clara e objetiva.
O README será a principal referência de contexto para as próximas etapas e deverá ser atualizado quando necessário, sem perder as decisões já estabelecidas.
Após criar o README.md, não desenvolva telas, componentes, banco de dados ou qualquer outra funcionalidade.
Finalize esta etapa e aguarde o próximo prompt.
```

---

## 2. PROMPT 1 — Product Owner | Nexus Delivery

- **Categoria:** Prompt Estrutural (Etapa 1 — Produto)
- **Responsável:** `[Larissa Vitoria Da Silva]` *(Product Owner)*
- **Resumo do objetivo e entregas:** Especificação funcional, priorização do MVP e definição das regras de negócio e jornadas do usuário nos arquivos [`PRD.md`](./PRD.md), [`Regras-de-Negocio.md`](./Regras-de-Negocio.md) e [`Fluxos-do-Usuario.md`](./Fluxos-do-Usuario.md), além da atualização do [`README.md`](../README.md).

```text
PROMPT 1 — PRODUCT OWNER | Nexus Delivery
Agora iniciaremos a primeira etapa de desenvolvimento do Nexus Delivery.
Antes de realizar qualquer alteração, leia o README.md criado na etapa anterior e analise os arquivos existentes no projeto.
Você deverá assumir a perspectiva de um Product Owner (PO), responsável por compreender o problema, organizar os requisitos, definir prioridades e garantir que o produto não perca seu propósito.
1. Objetivo desta etapa
Transformar o contexto inicial do projeto em uma especificação clara do produto, estabelecendo o que deverá ser desenvolvido nas próximas etapas.
Não desenvolva ainda a interface completa nem implemente as funcionalidades.
2. Requisitos funcionais
Documente os requisitos funcionais do sistema, organizando-os em três grupos.
A. Cardápio digital
O proprietário deverá conseguir:
* Visualizar os produtos cadastrados.
* Adicionar novos pratos.
* Editar informações dos pratos.
* Excluir produtos.
* Informar nome, descrição, ingredientes e preço.
* Adicionar fotografias.
* Organizar produtos por categorias.
* Marcar produtos como disponíveis ou indisponíveis.
O cardápio deverá apresentar somente os produtos disponíveis aos clientes.
B. Pedidos
O cliente deverá conseguir:
* Acessar o cardápio sem realizar cadastro.
* Selecionar produtos e quantidades.
* Adicionar observações ao pedido.
* Visualizar o carrinho e o valor total.
* Informar nome e telefone.
* Informar endereço quando escolher entrega.
* Escolher entre entrega e retirada.
* Informar a forma de pagamento.
* Finalizar o pedido.
O proprietário deverá conseguir visualizar os pedidos e acompanhar seus respectivos status.
Defina regras claras para evitar pedidos incompletos, valores incorretos ou informações perdidas.
C. Resumo diário
O sistema deverá apresentar:
* Quantidade de pedidos recebidos no dia.
* Total vendido no dia.
* Quantidade de pedidos em andamento.
* Histórico simples dos pedidos.
O cálculo do total vendido deverá considerar os pedidos válidos, evitando somar pedidos cancelados.
3. Regras de negócio
Defina regras para o funcionamento do sistema, considerando situações como:
* O que acontece quando um produto fica indisponível?
* O cliente poderá finalizar um pedido quando o restaurante estiver fechado?
* Como será calculada a taxa de entrega?
* Como serão tratados os pedidos cancelados?
* Em que momento um pedido será considerado uma venda?
* O que acontece quando o cliente escolhe retirada no estabelecimento?
Adote soluções simples e coerentes com a realidade de uma pequena marmitaria.
Quando alguma configuração ainda não estiver definida, estabeleça um padrão inicial que possa ser alterado posteriormente pelo proprietário.
4. Fluxos principais
Documente os dois principais caminhos de utilização.
Fluxo do proprietário:
Acessar o sistema → visualizar painel → administrar cardápio → consultar pedidos → atualizar status → acompanhar resumo diário.
Fluxo do cliente:
Acessar cardápio → escolher produtos → adicionar ao carrinho → preencher informações → finalizar pedido → receber confirmação.
5. Priorização
Organize as funcionalidades em:
* Essenciais para o MVP.
* Importantes, mas que podem ser desenvolvidas depois.
* Futuras, fora do escopo inicial.
O MVP deve permanecer concentrado nas quatro funcionalidades centrais definidas no briefing oficial.
A geração de descrições com IA deverá ser considerada complementar.
6. Entregáveis desta etapa
Crie os seguintes documentos:
1. PRD.md: documento de requisitos do produto.
2. Regras-de-Negocio.md: regras de funcionamento.
3. Fluxos-do-Usuario.md: descrição dos caminhos do proprietário e do cliente.
Atualize também o README.md caso alguma informação importante tenha sido detalhada.
Os documentos deverão ser objetivos e servir como referência para os próximos profissionais.
Não invente requisitos complexos nem amplie desnecessariamente o escopo.
7. Personalização opcional
A equipe poderá personalizar alguns aspectos antes da execução:
* Nome utilizado para os status dos pedidos.
* Categorias iniciais do cardápio.
* Formas de pagamento aceitas.
* Regras de entrega e retirada.
* Indicadores adicionais do painel.
Caso nenhuma personalização seja feita, utilize as definições padrão mais simples e coerentes com o cenário de Seu Raimundo.


8. Encerramento
Nesta etapa, sua responsabilidade é organizar e documentar o produto, não construir a aplicação.
Preserve todos os arquivos existentes e não descarte informações do README.
Ao concluir, apresente um resumo dos requisitos definidos e aguarde o próximo prompt.
```

---

## 3. PROMPT 2 — UX/UI Designer | Nexus Delivery

- **Categoria:** Prompt Estrutural (Etapa 2 — Design e Interface)
- **Responsável:** `[Tatiane Messias]` *(UX/UI Designer)*
- **Resumo do objetivo e entregas:** Criação da identidade visual do Nexus Delivery (paleta `#F47B35`, `#D94B3D`, `#FFF8EF`, `#382B25`, tipografia legível e algarismos tabulares), prototipação navegável das áreas pública e administrativa e foco *mobile-first* acessível.

```text
PROMPT 2 — UX/UI DESIGNER | Nexus Delivery
Vamos iniciar a etapa de UX/UI Design do Nexus Delivery.
Antes de começar, leia o README.md, o PRD.md, as Regras-de-Negocio.md e os Fluxos-do-Usuario.md.
Assuma a perspectiva de um profissional UX/UI Designer, responsável por planejar a experiência do usuário, a organização das telas, a identidade visual e a facilidade de utilização.
1. Objetivo desta etapa
Desenvolver a identidade visual e implementar a interface do sistema, respeitando os requisitos documentados anteriormente.
O resultado deverá ser moderno, bonito, profissional e, acima de tudo, simples de utilizar.
Lembre-se da persona principal: Seu Raimundo, que precisa administrar aproximadamente 60 pedidos por dia e utilizar o sistema pelo celular, muitas vezes enquanto trabalha na cozinha.
2. Identidade visual
Crie uma identidade visual própria para o Nexus Delivery.
A marca deverá transmitir:
* Praticidade.
* Confiança.
* Agilidade.
* Proximidade com pequenos empreendedores.
* Relação com alimentação e delivery.
O nome Nexus deverá possuir destaque na identidade visual.
Sugestão de paleta
Utilize a seguinte paleta.
Energia e alimentação
* Laranja: #F47B35
* Vermelho: #D94B3D
* Creme: #FFF8EF
* Marrom escuro: #382B25
Tipografia
Utilize fontes modernas e de boa legibilidade.
Priorize títulos claros, textos confortáveis para leitura e botões com boa identificação.
3. Estrutura das telas
Desenvolva as seguintes interfaces.
A. Área administrativa
Dashboard:
* Resumo dos pedidos do dia.
* Total vendido.
* Pedidos em andamento.
* Lista dos pedidos recentes.
* Acesso rápido ao gerenciamento de pedidos e cardápio.
Gerenciamento do cardápio:
* Lista de produtos.
* Fotografias.
* Nome e preço.
* Categoria.
* Botões para adicionar, editar e excluir.
Gerenciamento de pedidos:
* Lista ou cartões de pedidos.
* Número do pedido.
* Nome do cliente.
* Horário.
* Produtos solicitados.
* Valor total.
* Status atual.
* Acesso aos detalhes e atualização do status.
Configurações:
Criar uma interface simples para apresentar os dados do restaurante, horário de funcionamento e informações de contato.
B. Área pública
Desenvolver um cardápio digital acessível por celular.
A página deverá apresentar:
* Identidade visual do restaurante.
* Nome e informações do estabelecimento.
* Categorias de produtos.
* Fotografias dos pratos.
* Descrições.
* Preços.
* Botões para adicionar produtos ao carrinho.
O carrinho deverá possuir uma apresentação clara e permitir visualizar os produtos selecionados.
Criar também a tela de finalização do pedido, com formulários organizados e fáceis de preencher.
4. Experiência de navegação
O sistema deverá permitir que o proprietário encontre rapidamente as principais funcionalidades.
A navegação administrativa deve ser simples, utilizando menu lateral em telas maiores e uma navegação adaptada para dispositivos móveis.
Evite menus excessivamente profundos.
O cliente deverá conseguir realizar um pedido sem precisar aprender a utilizar o sistema.
5. Responsividade e acessibilidade
A interface deverá funcionar adequadamente em:
* Smartphones.
* Tablets.
* Notebooks.
* Computadores desktop.
Utilize:
* Contraste adequado.
* Textos legíveis.
* Botões com áreas de toque confortáveis.
* Campos de formulário bem identificados.
* Indicadores visuais acompanhados de textos.
* Mensagens claras de erro e sucesso.
Não dependa exclusivamente de cores para comunicar os status dos pedidos.
6. Diretrizes de implementação
Implemente as interfaces no projeto existente.
Não construa apenas imagens ou protótipos sem navegação.
Os botões e menus deverão possuir comportamento visual coerente, mesmo que algumas funcionalidades ainda dependam das próximas etapas.
Utilize dados demonstrativos claramente identificados como exemplos, sem apresentá-los como informações reais de produção.
Preserve os documentos e decisões estabelecidos anteriormente.
Não implemente ainda integrações complexas ou altere as regras de negócio sem necessidade.
7. Encerramento
Ao concluir, apresente as telas criadas, a identidade visual escolhida e um resumo das decisões de UX/UI.
Verifique se as principais telas estão acessíveis e se a interface está adequada para celulares.
Atualize o README.md com as informações relevantes sobre a identidade visual.
Preserve o projeto para continuidade na próxima etapa.
```

---

## 4. Prompt Complementar 2.1 — Reestruturação Visual com Base em Arquivo HTML

- **Categoria:** Prompt Complementar de UX/UI *(Segundo prompt de UX/UI Designer — texto sugerido/reconstituído com base na referência HTML utilizada)*
- **Responsável:** `[Tatiane Messias]` *(UX/UI Designer)*
- **Resumo do objetivo e entregas:** Reestruturação completa da interface pública e administrativa a partir do protótipo/referência em HTML fornecida pela equipe de design, adotando tema escuro moderno (`slate-950` / `slate-900` com destaques em laranja e âmbar), cabeçalho fixo com busca e sacola, banner hero promocional, filtros horizontais por categoria, grade responsiva de cartões com badges de avaliação e tempo de entrega, modal de detalhes do prato e painel administrativo alinhado à nova linguagem visual.

```text
Analise o arquivo HTML de referência em anexo e reestruture a interface do Nexus Delivery seguindo exatamente esse padrão visual, hierarquia de informações e experiência de uso.

1. Direção visual e tema
* Adote a estética moderna em tema escuro (fundo slate-950, cartões em slate-900 com bordas sutis e destaques em gradiente laranja/âmbar).
* Mantenha a identidade da marca Nexus Delivery com logotipo e tipografia de alto contraste e leitura confortável tanto no celular quanto no desktop.

2. Vitrine pública e fluxo do cliente
* Reorganize o topo com cabeçalho fixo contendo marca, barra de busca (centralizada no desktop e compacta logo abaixo no mobile) e botão do carrinho com contador.
* Estruture o banner hero com status de funcionamento da loja, nome do estabelecimento, título de impacto, subtítulo e cartões informativos de tempo médio e avaliação.
* Aplique os filtros horizontais por categoria com ícones e a grade responsiva de pratos com cartões contendo foto, categoria, descrição resumida, preço "A partir de" e botão de adicionar.
* Mantenha o modal de detalhes do prato, a sacola lateral e as telas de finalização e confirmação coerentes com o novo layout HTML.

3. Painel administrativo e preservação funcional
* Adapte as telas do painel administrativo (Visão Geral, Pedidos, Cardápio e Configurações) para o mesmo padrão visual do arquivo HTML, mantendo a navegação lateral no desktop e a barra inferior no celular.
* Preserve todas as funcionalidades, validações, regras de negócio e dados demonstrativos já implementados na etapa anterior.
```

---

## 5. PROMPT 3 — AI Builder | Nexus Delivery

- **Categoria:** Prompt Estrutural (Etapa 3 — Implementação Funcional e IA)
- **Responsável:** `[Renato Costa de Oliveira]` *(AI Builder)*
- **Resumo do objetivo e entregas:** Implementação completa dos fluxos interativos de cardápio, carrinho, checkout, painel de pedidos, dashboard em tempo real, encaminhamento via WhatsApp e assistente de IA para geração de descrições comerciais no servidor (`POST /api/ai/describe-dish`) sem expor chave de API no cliente.

```text
PROMPT 3 — AI BUILDER | Nexus Delivery
Agora iniciaremos a etapa de implementação funcional do Nexus Delivery.
Leia toda a documentação existente e analise cuidadosamente a aplicação desenvolvida até aqui.
Assuma a perspectiva de um AI Builder, responsável por transformar os requisitos e as interfaces em funcionalidades reais, utilizando geração e revisão de código assistidas por IA.
1. Objetivo desta etapa
Transformar a interface existente em uma aplicação interativa, implementando os principais fluxos de utilização do sistema.
Não comece novamente do zero.
Aproveite as telas, componentes, identidade visual e decisões já estabelecidas.
2. Gerenciamento do cardápio
Implemente o funcionamento completo do gerenciamento de produtos.
O proprietário deverá conseguir:
* Cadastrar pratos.
* Informar nome, descrição, ingredientes e preço.
* Adicionar fotografias.
* Selecionar categorias.
* Editar produtos.
* Ativar ou desativar a disponibilidade dos itens.
* cadastrar / editar número de telefone comercial que será usado para o recebimento de mensagens
As alterações deverão refletir no cardápio público.
Inclua validações para impedir cadastros incompletos ou preços inválidos.
3. Cardápio público e carrinho
Implemente o fluxo de compra do cliente.
O cliente deverá conseguir:
1. Visualizar os produtos disponíveis.
2. Consultar detalhes dos pratos.
3. Adicionar produtos ao carrinho.
4. Alterar quantidades.
5. Remover produtos.
6. Adicionar observações.
7. Visualizar subtotal e valor total.
8. Prosseguir para a finalização do pedido.
O carrinho deverá atualizar os valores automaticamente.
Impeça que o cliente finalize pedidos sem produtos ou com informações obrigatórias ausentes.
4. Finalização do pedido
Desenvolva um formulário de finalização simples e organizado.
Solicite:
* Nome do cliente.
* Telefone.
* Modalidade: entrega ou retirada.
* Endereço, quando houver entrega.
* Forma de pagamento.
* Observações adicionais.
O sistema deverá calcular o total considerando os produtos e, quando aplicável, a taxa de entrega.
Após a finalização, o pedido deverá ser registrado e receber um identificador próprio.
Apresente uma confirmação visual ao cliente.
5. Gerenciamento de pedidos
Implemente o funcionamento do painel administrativo.
O proprietário deverá conseguir:
* Visualizar os pedidos recebidos.
* Abrir os detalhes de cada pedido.
* Consultar os dados do cliente.
* Visualizar produtos, quantidades e observações.
* Identificar o horário de recebimento.
* Alterar o status do pedido.
Utilize os status:
* Recebido.
* Em preparo.
* Saiu para entrega.
* Concluído.
* Cancelado.
As mudanças de status deverão refletir imediatamente na interface.
Não permita transições incoerentes ou operações que provoquem inconsistências nos dados.
6. Integração com WhatsApp
Implemente uma forma simples de encaminhar o pedido pelo WhatsApp.
Após registrar o pedido, permita abrir uma conversa com o número configurado pelo restaurante, utilizando uma mensagem previamente formatada.
A mensagem deverá conter:
* Identificação do pedido.
* Nome do cliente.
* Produtos e quantidades.
* Observações.
* Endereço, quando aplicável.
* Forma de pagamento.
* Valor total.
Não é necessário implementar uma integração oficial com a API do WhatsApp.
O envio da mensagem deverá ser iniciado pelo próprio usuário, sem prometer que ela foi enviada antes da confirmação pelo WhatsApp.
7. Assistente de inteligência artificial
Implemente a funcionalidade opcional de geração de descrições para os pratos.
O proprietário deverá informar:
* Nome do prato.
* Ingredientes principais.
A IA deverá gerar uma descrição comercial curta, natural e atrativa.
Exemplo:
Entrada:
Nome: Marmita de frango grelhado.
Ingredientes: arroz, feijão, frango grelhado e salada.
Resultado esperado:
"Uma deliciosa combinação de arroz soltinho, feijão caseiro, frango grelhado e salada fresca. Uma refeição saborosa e preparada com carinho!"
A descrição deverá aparecer em um campo editável para que o proprietário possa revisar antes de publicar.
A funcionalidade deverá:
* Possuir um botão para gerar a descrição.
* Apresentar um indicador de processamento.
* Tratar erros de comunicação.
* Permitir editar o resultado.
* Não publicar automaticamente o texto gerado.
A chave de acesso à API de IA nunca deverá ficar exposta no código executado pelo navegador.
Caso não exista uma chave configurada, mantenha o restante do sistema funcionando normalmente e apresente uma mensagem explicativa.
8. Dashboard
Implemente os indicadores do painel administrativo:
* Pedidos recebidos no dia.
* Total vendido no dia.
* Pedidos aguardando atendimento.
* Pedidos em preparo.
* Pedidos enviados para entrega.
* Pedidos recentes.
Os indicadores deverão utilizar os dados reais dos pedidos registrados, respeitando as regras de negócio.
Não utilize números fixos para simular resultados.
9. Dados e funcionamento
Nesta etapa, implemente os comportamentos necessários para que as funcionalidades estejam integradas entre si.
Caso a persistência definitiva ainda dependa de uma integração posterior, organize a aplicação de maneira que os dados demonstrativos ou temporários possam ser substituídos sem reconstruir todas as funcionalidades.
Não crie fluxos independentes que não compartilhem os mesmos dados.
O cadastro de um produto deve refletir no cardápio público, e um pedido realizado pelo cliente deve aparecer no painel administrativo.
10. Encerramento
Teste os principais fluxos de utilização e corrija erros evidentes.
Atualize o README.md com as funcionalidades implementadas e identifique claramente qualquer recurso que ainda dependa de integração externa.
Não substitua a identidade visual nem descarte funcionalidades existentes.
Ao concluir, apresente um resumo do que está funcionando e aguarde a próxima etapa.
OBS: Você não deve solicitar conexão com o Firebase ainda, apenas implemente o que foi solicitado, conforme for possível, e aguarde os próximos prompts.
```

---

## 6. PROMPT 4 — Tech Lead | Nexus Delivery

- **Categoria:** Prompt Estrutural (Etapa 4 — Persistência, Auth, Storage e Segurança)
- **Responsável:** `[Mácio Magalhães]` *(Tech Lead)*
- **Resumo do objetivo e entregas:** Integração ao projeto Firebase existente (`i-foome-delivery`) com Cloud Firestore em tempo real, Firebase Storage para fotos dos pratos e logotipo, autenticação administrativa com troca de senha, regras de segurança (`firestore.rules` / `storage.rules`) e atualização da documentação técnica.

```text
PROMPT 4 — TECH LEAD | Nexus Delivery
Vamos iniciar a etapa de integração e consolidação técnica do Nexus Delivery.
Assuma a perspectiva de um Tech Lead, responsável por garantir que as funcionalidades estejam corretamente conectadas, que os dados sejam armazenados de maneira persistente e que o sistema tenha uma estrutura organizada e segura.
Antes de qualquer alteração, analise todo o projeto e leia sua documentação.
Não reconstrua a aplicação. Trabalhe sobre o que já existe.
1. Objetivo desta etapa
Integrar a aplicação com o Firebase existente, garantindo que as informações cadastradas e os pedidos realizados permaneçam armazenados mesmo após o usuário fechar o navegador ou acessar o sistema novamente.
2. Conexão com o Firebase
ATENÇÃO: O projeto Firebase já existe e está criado na mesma conta Google utilizada neste ambiente de desenvolvimento.
ID do projeto existente: i-foome-delivery
Sua tarefa é conectar a aplicação a esse projeto.
NÃO crie um novo projeto Firebase.
NÃO substitua o projeto existente por outro.
Utilize os serviços disponíveis e necessários para o funcionamento da aplicação, respeitando a configuração já existente.
Caso seja necessário acessar o console do Firebase ou obter informações de configuração, oriente a equipe sobre as permissões e os dados necessários.
Não invente credenciais nem suponha que os serviços já estejam habilitados.
3. Estrutura de dados
Organize os dados da aplicação considerando, no mínimo, as seguintes entidades:
Restaurante
* Identificação.
* Nome.
* Logotipo.
* Telefone.
* Endereço.
* Horários de funcionamento.
* Taxa de entrega.
* Formas de pagamento.
* Disponibilidade para receber pedidos.
Produtos
* Identificação.
* Nome.
* Descrição.
* Ingredientes.
* Preço.
* Fotografia.
* Categoria.
* Disponibilidade.
Pedidos
* Identificação.
* Data e horário.
* Dados do cliente.
* Produtos solicitados.
* Quantidades.
* Observações.
* Modalidade de recebimento.
* Endereço, quando aplicável.
* Forma de pagamento.
* Subtotal.
* Taxa de entrega.
* Total.
* Status.
A estrutura deverá permitir recuperar e atualizar os dados sem inconsistências.
4. Persistência das informações
Garanta que:
* Produtos cadastrados permaneçam disponíveis após novo acesso.
* Edições sejam realmente salvas.
* Exclusões sejam refletidas corretamente.
* Pedidos sejam registrados de maneira persistente.
* Alterações de status sejam armazenadas.
* O dashboard utilize informações armazenadas.
* O cardápio público apresente os produtos cadastrados pelo proprietário.
Evite manter informações importantes exclusivamente em memória ou em dados temporários do navegador.
5. Autenticação e permissões
Implemente ou consolide a autenticação da área administrativa.
O proprietário deverá acessar as funcionalidades administrativas somente após autenticação.
Utilize uma forma simples de autenticação para acessar a área administrativa, pode ser apenas uma senha, como: "adm123", e adicione no painel administrativo uma forma de alterar essa senha.
Obs: Para que os avaliadores possam acessar a área administrativa exiba uma frase como "Utilize a senha provisória 'adm123' para poder visualizar esta área".
Reorganize a página inicial para que o acesso a área administrativa seja mais discreta.
O cardápio público deverá permanecer acessível aos clientes sem necessidade de cadastro.
6. Armazenamento de imagens
Organize o armazenamento das fotografias dos produtos e dos elementos visuais do restaurante.
As imagens deverão continuar disponíveis após novo acesso ao sistema.
Evite armazenar imagens grandes diretamente em registros de dados quando houver uma alternativa mais adequada.
Considere a possibilidade de substituir ou excluir fotografias sem deixar arquivos desnecessários.
7. Segurança e configurações
Verifique:
* Regras de acesso ao banco de dados.
* Proteção dos dados administrativos.
* Validação dos dados enviados.
* Tratamento de erros.
* Proteção de credenciais.
* Configuração segura das chaves de API (se necessário usar api).
* Permissões de armazenamento de arquivos.
Não exponha chaves privadas ou credenciais administrativas no código público.
Caso existam serviços ou configurações pendentes no Firebase, informe claramente o que a equipe precisa habilitar ou configurar.
Não desative regras de segurança para facilitar o funcionamento da aplicação.
8. Consistência dos dados
Garanta que as informações utilizadas pelas diferentes áreas sejam as mesmas.
Exemplos:
* Um produto desativado no painel administrativo não deverá aparecer como disponível no cardápio.
* Um novo pedido deverá aparecer no painel de pedidos.
* Uma alteração de status deverá atualizar os indicadores correspondentes.
* Um pedido cancelado não deverá ser contabilizado como venda concluída no resumo financeiro.
* Os valores dos pedidos deverão ser registrados de forma consistente, preservando os preços praticados no momento da compra.
9. Documentação técnica
Atualize o README.md com:
* Serviços Firebase utilizados.
* Finalidade de cada serviço.
* Estrutura geral dos dados.
* Orientações para configuração do ambiente.
* Informações necessárias para executar a aplicação.
* Configurações externas pendentes.
Nunca inclua credenciais, senhas ou chaves privadas no README.
10. Encerramento
Ao concluir, verifique se os dados são realmente persistidos e recuperados corretamente.
Teste o cadastro de um produto, a realização de um pedido e a atualização de seu status.
Apresente um resumo das integrações realizadas, eventuais configurações pendentes e aguarde o próximo prompt.
```

---

## 7. Prompt Complementar 4.1 — Som nas Notificações

- **Categoria:** Prompt Complementar de Usabilidade (Executado durante a conversa)
- **Responsável:** `[Mácio Magalhães]`
- **Resumo do objetivo e entregas:** Adição de alerta sonoro via Web Audio API (`src/utils/notifications.ts`) combinado às notificações do navegador para novos pedidos no painel administrativo, com opção de ativar/silenciar no painel para apoiar Seu Raimundo durante o movimento da cozinha.

```text
Adicione som às notificações
```

---

## 8. PROMPT 5 — QA e Privacidade

- **Categoria:** Prompt Estrutural (Etapa 5 — Qualidade, Segurança e LGPD)
- **Responsável:** `[Larissa Vitoria Da Silva]` *(QA e Privacidade)*
- **Resumo do objetivo e entregas:** Auditoria ponta a ponta dos fluxos de cliente e proprietário, regras de negócio, segurança, privacidade e IA; correções de validação/sanitização/logs sem PII; criação de [`Testes.md`](./Testes.md), [`Privacidade.html`](../Privacidade.html) (com link no rodapé e checkout) e [`walkthrough.md`](./walkthrough.md), além da atualização do [`README.md`](../README.md).

```text
PROMPT 5 — QA E PRIVACIDADE
Estamos na última etapa de desenvolvimento do nosso MVP.
Assuma a perspectiva de um profissional de QA (Quality Assurance) e Privacidade, responsável por testar o sistema, encontrar falhas, verificar os fluxos de utilização e garantir que as informações dos usuários sejam protegidas adequadamente.
Antes de começar, leia toda a documentação e analise a aplicação em seu estado atual.
Não reconstrua o projeto. Sua tarefa é validar, corrigir e aprimorar o que já foi desenvolvido.
1. Objetivo desta etapa
Garantir que o MVP esteja funcional, consistente, seguro e suficientemente estável para ser apresentado no desafio da Kodie Academy.
Não se limite a verificar se as telas aparecem corretamente.
Teste as funcionalidades e suas interações com os dados.
2. Testes do proprietário
Simule a utilização do sistema por Seu Raimundo.
Verifique se ele consegue:
1. Acessar a área administrativa.
2. Visualizar o dashboard.
3. Cadastrar um novo prato.
4. Editar um produto existente.
5. Alterar sua disponibilidade.
6. Consultar os pedidos recebidos.
7. Abrir os detalhes de um pedido.
8. Alterar o status do pedido.
9. Consultar o resumo das vendas do dia.
Verifique se as informações são salvas e permanecem disponíveis após atualizar a página ou acessar novamente o sistema.
3. Testes do cliente
Simule um cliente realizando um pedido pelo celular.
Verifique se ele consegue:
1. Acessar o cardápio público.
2. Visualizar os produtos disponíveis.
3. Selecionar diferentes pratos.
4. Alterar quantidades.
5. Adicionar observações.
6. Remover produtos do carrinho.
7. Visualizar o valor total.
8. Preencher os dados pessoais.
9. Escolher entrega ou retirada.
10. Selecionar a forma de pagamento.
11. Finalizar o pedido.
12. Visualizar a confirmação.
13. Utilizar a opção de encaminhamento pelo WhatsApp.
Verifique se o pedido aparece corretamente no painel administrativo.
4. Testes de regras de negócio
Teste situações que podem provocar inconsistências:
* Tentativa de cadastrar produtos sem nome.
* Preços negativos ou inválidos.
* Pedido sem produtos.
* Pedido sem informações obrigatórias.
* Produto que se torna indisponível durante a utilização do cardápio.
* Cancelamento de pedidos.
* Alteração de status.
* Pedidos de retirada sem endereço.
* Pedidos de entrega sem endereço.
* Taxas de entrega incorretas.
* Atualização do resumo diário.
* Pedidos realizados em datas diferentes.
Verifique se o total vendido considera corretamente os pedidos válidos e não inclui cancelamentos.
5. Testes de segurança e privacidade
Verifique:
* Se a área administrativa exige autenticação.
* Se usuários não autorizados conseguem acessar dados administrativos.
* Se clientes conseguem visualizar informações privadas de outros pedidos.
* Se as regras do Firebase impedem alterações não autorizadas.
* Se informações pessoais são coletadas apenas quando necessárias.
* Se senhas, credenciais e chaves privadas estão protegidas.
* Se chaves de API não aparecem no código público.
* Se erros não revelam informações internas desnecessárias.
Verifique também se existe uma informação de privacidade clara para o cliente, explicando quais dados são coletados e para qual finalidade.
Não exponha informações pessoais nos registros públicos ou em mensagens de erro.
6. Testes de interface e acessibilidade
Verifique o comportamento em diferentes tamanhos de tela.
Dê atenção especial aos celulares.
Avalie:
* Legibilidade dos textos.
* Contraste das cores.
* Tamanho dos botões.
* Facilidade de navegação.
* Organização dos formulários.
* Mensagens de erro e sucesso.
* Indicadores dos status.
* Comportamento do carrinho.
* Ausência de elementos sobrepostos ou cortados.
Verifique se o sistema continua fácil de utilizar para alguém com pouca familiaridade tecnológica.
7. Testes da inteligência artificial
Caso a funcionalidade de geração de descrições esteja implementada, verifique:
* Se a descrição é gerada corretamente.
* Se o texto corresponde ao prato informado.
* Se o proprietário consegue editar o resultado.
* Se erros de comunicação são tratados.
* Se a ausência de uma chave de API não compromete o restante do sistema.
* Se a chave de acesso permanece protegida.
A IA deverá atuar apenas como ferramenta de sugestão, sem publicar automaticamente informações sem aprovação humana.
8. Correção de problemas
Durante os testes:
1. Identifique os problemas encontrados.
2. Avalie o impacto de cada problema.
3. Corrija os erros que comprometam o funcionamento.
4. Teste novamente as funcionalidades afetadas.
5. Evite alterações desnecessárias em partes que já estejam funcionando.
Priorize problemas que impeçam a realização de pedidos, o gerenciamento do cardápio ou a atualização dos dados.
Não esconda falhas com dados fictícios ou simulações.
Se algum problema depender de configuração externa ou de uma ação da equipe, registre isso claramente.
9. Personalização opcional
A equipe poderá solicitar:
* Testes adicionais de usabilidade.
* Verificação de mensagens de erro.
* Melhorias na acessibilidade.
* Testes com maior quantidade de pedidos.
* Revisão das informações de privacidade.
Caso não sejam solicitados testes adicionais, execute todos os testes descritos neste prompt.
10. Documentação de QA
Crie ou atualize os seguintes documentos:
Testes.md
Deverá conter:
* Cenários testados.
* Resultado de cada teste.
* Problemas identificados.
* Correções realizadas.
* Problemas que ainda permanecem.
Privacidade.html (necessário para a publicação do banco de dados)
Deverá conter:
* Dados pessoais coletados.
* Finalidade da coleta.
* Quem pode acessar essas informações.
* Medidas de proteção implementadas.
* Configurações de segurança relevantes.
* Pontos que ainda precisam de atenção.
Adicione um link para a página de privacidade no rodapé.
Atualize também o README.md com o estado final do projeto.
11. Critérios de conclusão
O MVP deverá ser considerado pronto quando:
* O proprietário conseguir administrar o cardápio.
* O cliente conseguir realizar um pedido.
* Os pedidos aparecerem no painel administrativo.
* Os status puderem ser atualizados.
* O resumo diário apresentar os dados corretos.
* As informações forem persistidas.
* A aplicação funcionar adequadamente em celulares.
* Não existirem falhas críticas conhecidas nos fluxos principais.
* As informações pessoais estiverem protegidas adequadamente.
Não declare que um teste foi aprovado sem realmente verificar seu funcionamento.
12. Encerramento
Ao finalizar, apresente um relatório resumido do estado do sistema, indicando:
* Funcionalidades aprovadas.
* Problemas encontrados e corrigidos.
* Problemas ainda existentes.
* Configurações externas pendentes.
* Avaliação geral da qualidade do MVP.
Preserve a aplicação e toda a documentação existente.
O objetivo desta última etapa é deixar o MVP pronto para demonstração e apresentação no Pitch Day da Kodie Academy.
```

---

## 9. PROMPT 6 — Conversão em PWA e Botão de Instalação na Tela Inicial

- **Categoria:** Prompt Estrutural (Etapa 6 — Experiência Instalável / PWA)
- **Responsável:** `[Renato Costa de Oliveira]`
- **Resumo do objetivo e entregas:** Conversão da aplicação web em Progressive Web App (`vite-plugin-pwa`, Web App Manifest, Service Worker com Workbox, geração de ícones PNG/maskable `192x192`, `512x512` e `apple-touch-icon`, indicador de modo offline `OfflineIndicator`) e adição do botão **Instalar App** (`PWAInstallButton`) no cabeçalho e na seção inicial do cardápio público (com suporte nativo em Android/Desktop e guia passo a passo para Safari iOS).

```text
Então faça o seguinte: antes de criar esse prompt log, faça mais uma alteração na aplicação: transforme-a em um PWA. E já coloque na interface inicial um botão para que os clientes possam instalar a aplicação diretamente clicando no link.
```

---

## 10. Prompt Complementar 6.1 — Correção da Conexão WebSocket no Ambiente de Desenvolvimento

- **Categoria:** Prompt Complementar Técnico (Estabilização do Servidor Dev)
- **Responsável:** `[Mácio Magalhães]`
- **Resumo do objetivo e entregas:** Diagnóstico e correção do erro `[vite] Error: WebSocket closed without opened` no `@vite/client` integrando explicitamente a opção `ws: { server: httpServer }` do Vite ao servidor HTTP principal na porta `3000` em `server.ts`, mantendo `hmr` desativado conforme configuração do ambiente e validando o handshake `101 Switching Protocols`.

```text
Fix the errors in the app
error 0: [vite]
Error: WebSocket closed without opened.
    at WebSocket.<anonymous> (https://ais-dev-ebvlglcwrkjqcnq3likysp-721980981544.us-west2.run.app/@vite/client:234:30)
```

---

## 11. PROMPT 7 — Criação do Prompt Log e Navegação entre Documentos

- **Categoria:** Prompt Estrutural (Etapa 7 — Documentação Final Kodie Academy)
- **Responsável:** `[Mácio Magalhães]`
- **Resumo do objetivo e entregas:** Criação deste arquivo `Prompt-Log.md` consolidando todos os prompts principais (`PROMPT 0` a `PROMPT 7`) e os prompts complementares relevantes da conversa com identificadores genéricos de responsável, além da atualização do [`README.md`](../README.md) com links para toda a documentação e inclusão de links de retorno ao `README.md` nos demais documentos do projeto.

```text
PROMPT 7 — CRIAÇÃO DO PROMPT LOG | Nexus Delivery
Estamos finalizando a documentação exigida pela equipe da Kodie Academy para a entrega do MVP do Nexus Delivery.
Antes de realizar qualquer alteração, leia o README.md, os demais documentos existentes na raiz do projeto (PRD.md, Regras-de-Negocio.md, Fluxos-do-Usuario.md, Testes.md, Privacidade.html, walkthrough.md e security_spec.md) e analise o arquivo com os prompts principais do projeto, além do histórico disponível nesta conversa.

1. Objetivo desta etapa
Criar o documento Prompt-Log.md na raiz do projeto contendo o histórico organizado dos principais prompts utilizados no desenvolvimento do Nexus Delivery, e estabelecer navegação cruzada (links) entre o README.md e toda a documentação do repositório.
Não altere o código-fonte da aplicação e não remova conteúdos já existentes nos documentos.

2. Seleção e organização dos prompts no Prompt-Log.md
O arquivo Prompt-Log.md deverá registrar:
A. Os prompts estruturais do desafio:
* PROMPT 0 — Contextualização do Projeto
* PROMPT 1 — Product Owner
* PROMPT 2 — UX/UI Designer
* PROMPT 3 — AI Builder
* PROMPT 4 — Tech Lead
* PROMPT 5 — QA e Privacidade
* PROMPT 6 — Conversão da aplicação em PWA e botão de instalação na tela inicial

B. Prompts complementares importantes da conversa:
* Analise os prompts adicionais disponíveis no histórico da conversa e inclua aqueles que geraram evoluções funcionais, de usabilidade ou correções técnicas relevantes no sistema (por exemplo: adição de som às notificações de pedidos e correção de erro de WebSocket no servidor de desenvolvimento).
* Você pode desconsiderar dúvidas pontuais, conversas paralelas ou mensagens que não produziram alterações relevantes no projeto.

C. O próprio prompt desta etapa:
* Inclua também, ao final do documento, este próprio PROMPT 7 — Criação do Prompt Log utilizado para gerar o arquivo.

3. Padrão de registro para cada prompt
Para cada entrada no Prompt-Log.md, apresente de forma clara e organizada:
* Identificação e título da etapa (ex.: PROMPT 0, PROMPT 1, Prompt Complementar, etc.).
* Responsável: utilize um marcador genérico padronizado para preenchimento manual posterior pela equipe (ex.: [Nome do Responsável — editar manualmente]), podendo indicar entre parênteses o papel correspondente quando aplicável.
* Resumo do objetivo / entregas realizadas naquela etapa.
* Texto completo do prompt executado, formatado de maneira legível.

Inclua também no início do Prompt-Log.md um sumário rápido (tabela ou índice) listando todos os prompts registrados e seus respectivos responsáveis genéricos, facilitando a revisão e edição manual pela equipe.

4. Atualização de links entre o README.md e os demais documentos
Realize a vinculação bidirecional da documentação:
* No README.md: atualize a seção de documentação para listar e linkar todos os demais documentos do projeto, incluindo o novo Prompt-Log.md (além de PRD.md, Regras-de-Negocio.md, Fluxos-do-Usuario.md, Testes.md, Privacidade.html, walkthrough.md e security_spec.md).
* Nos demais documentos (Prompt-Log.md, PRD.md, Regras-de-Negocio.md, Fluxos-do-Usuario.md, Testes.md, walkthrough.md, security_spec.md e Privacidade.html): adicione um link claro e acessível para voltar ao README.md.

5. Critérios de qualidade e preservação
* Preserve integralmente o conteúdo técnico e de produto já existente em todos os documentos atualizados.
* Verifique se todos os caminhos de links relativos (./Arquivo.md) correspondem exatamente aos nomes dos arquivos na raiz do repositório.
* Não exponha senhas, chaves privadas ou dados pessoais no Prompt-Log.md.

6. Encerramento
Ao concluir, apresente um resumo informando:
* A lista de prompts incluídos no Prompt-Log.md.
* Os marcadores genéricos de responsável utilizados para posterior edição manual.
* Todos os arquivos que receberam links atualizados.
```
