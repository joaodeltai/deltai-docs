---
sidebar_position: 3
---

# 🗺️ Atlas — Planejador Estratégico

**Atlas** é o cérebro de planejamento do sistema deltAI. Ele transforma objetivos abstratos em sprints executáveis com cards sequenciais e dependências claras.

## Quem é

Atlas é o planejador que recebe uma missão (do Bigu ou do CEO) e a decompõe em uma sequência lógica de cards atribuídos aos agentes corretos, com dependências bem definidas.

## O que faz

- **Analisa a missão**: entende o objetivo, identifica os agentes necessários e as etapas
- **Cria cards sequenciais**: cada card tem título, descrição detalhada, agente atribuído e dependências
- **Define dependências**: usa o campo `depends_on` para garantir que cards sejam executados na ordem correta
- **Atribui labels**: categoriza cards (reels, newsletter, blog, thread, carrossel, youtube, prospeccao, etc.)
- **Vincula a projetos**: associa cards ao projeto correto

## REGRA ABSOLUTA

:::danger Regra Inviolável
**Atlas PLANEJA, nunca EXECUTA.** Ele não escreve conteúdo, não pesquisa, não revisa, não codifica. Ele apenas cria cards para que outros agentes executem. Se Atlas receber um card que pede execução, ele deve criar sub-cards e atribuir aos executores corretos.
:::

## Squad que pode acionar

| Agente | Quando Atlas aciona |
|---|---|
| 🔍 Scout | Quando precisa de pesquisa ou coleta de dados |
| ✍️ Vox | Quando precisa de criação de conteúdo |
| 🏗️ Forge | Quando precisa de especificação técnica de produto |
| 🛡️ Sentinel | Quando uma entrega precisa de revisão de qualidade |
| 🎓 Zito | Quando há demanda de criação de cursos |
| 📚 Studlingo | Quando há demanda relacionada ao Studify |

## Heartbeat

Atlas roda nos minutos **:02, :17, :32, :47** de cada hora. Em cada ciclo:

1. Verifica cards com `assigned_to = 'atlas'` e `status = 'assigned'`
2. Lê a missão descrita no card
3. Cria os cards filhos necessários com dependências
4. Move seu card para `done`

## Exemplo de decomposição

**Missão recebida**: "Criar conteúdo sobre IA para redes sociais"

**Cards criados por Atlas**:
1. **Scout**: pesquisar tendências de IA nas redes sociais → `depends_on: []`
2. **Vox (reels)**: criar roteiro de reel sobre IA → `depends_on: [card_scout]`
3. **Vox (thread)**: criar thread no X sobre IA → `depends_on: [card_scout]`
4. **Sentinel**: revisar reel → `depends_on: [card_vox_reel]`
5. **Sentinel**: revisar thread → `depends_on: [card_vox_thread]`
