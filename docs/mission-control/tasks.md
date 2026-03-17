---
sidebar_position: 3
---

# Tasks — Missões

**Tasks** são missões de alto nível criadas pelo CEO ou pelo Bigu. Cada task representa um objetivo maior que pode gerar múltiplos cards filhos executados por diferentes agentes.

## O que é uma Task

Enquanto um **card** é uma tarefa atômica (uma ação para um agente), uma **task** é uma missão completa que pode envolver pesquisa, criação de conteúdo, revisão e publicação — gerando vários cards coordenados.

## Status de uma Task

| Status | Descrição |
|---|---|
| `planning` | Task criada, Atlas ainda vai decompor em cards |
| `in_progress` | Cards filhos estão sendo executados |
| `review` | Todos os cards foram executados, aguardando revisão final |
| `done` | Task concluída com sucesso |
| `blocked` | Task travada por impedimento |

```mermaid
stateDiagram-v2
    [*] --> planning
    planning --> in_progress: Atlas criou os cards
    in_progress --> review: Todos cards concluídos
    review --> done: Aprovada
    in_progress --> blocked: Impedimento
    blocked --> in_progress: Desbloqueada
```

## Como criar Tasks

### Via Bigu no Telegram
Envie uma mensagem para o Bigu descrevendo a missão. Ele criará a task e acionará o Atlas para planejamento.

### Via Mission Control
Na seção **Tarefas**, clique em "Nova Tarefa" e preencha título, descrição e projeto associado.

## Relação Task → Cards

Uma task pode gerar múltiplos cards. Exemplo:

**Task**: "Criar campanha de conteúdo sobre IA generativa"

**Cards gerados pelo Atlas**:
1. Scout: pesquisar tendências de IA generativa
2. Vox: criar newsletter sobre o tema
3. Vox: criar thread no X
4. Vox: criar roteiro de reel
5. Sentinel: revisar newsletter
6. Sentinel: revisar thread
7. Sentinel: revisar reel
