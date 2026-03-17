---
sidebar_position: 2
---

# Kanban — Cards e Fluxo de Trabalho

O **Kanban** é o coração operacional do sistema deltAI. Todo trabalho executado por agentes é representado por **cards** que fluem por um pipeline de status definido.

## O que são Cards

Cards são a **unidade básica de trabalho** do sistema. Cada card representa uma tarefa atômica que um agente deve executar. Cards são criados pelo Atlas (via planejamento) ou pelo Bigu (manualmente) e processados automaticamente pelos agentes nos seus heartbeats.

## Status possíveis

```mermaid
stateDiagram-v2
    [*] --> backlog
    backlog --> assigned: Dependências resolvidas
    assigned --> doing: Agente pega o card
    doing --> review: Execução completa
    review --> done: Aprovado
    review --> doing: Reprovado pelo Sentinel
    backlog --> cancelled: Cancelado
    doing --> blocked: Impedimento
    blocked --> doing: Desbloqueado
```

| Status | Descrição |
|---|---|
| `backlog` | Card criado, aguardando dependências serem resolvidas |
| `assigned` | Dependências OK, card disponível para o agente processar |
| `doing` | Agente está trabalhando no card |
| `review` | Execução finalizada, aguardando revisão (Sentinel ou CEO) |
| `done` | Card concluído e aprovado |
| `blocked` | Card travado por impedimento externo |
| `cancelled` | Card cancelado (não será executado) |

## Campos principais de um Card

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | UUID | Identificador único |
| `title` | text | Título descritivo da tarefa |
| `description` | text | Descrição detalhada com instruções para o agente |
| `status` | text | Status atual (backlog, assigned, doing, review, done, blocked, cancelled) |
| `assigned_to` | text | Nome do agente responsável (scout, vox, forge, sentinel, etc.) |
| `labels` | text[] | Categorias (reels, newsletter, blog, thread, carrossel, youtube, prospeccao) |
| `project_id` | UUID | Projeto ao qual o card pertence |
| `depends_on` | UUID[] | Array de IDs de cards que precisam estar `done` antes deste |
| `output_data` | jsonb | Resultado da execução (conteúdo produzido, dados de pesquisa, etc.) |
| `intel_content_id` | UUID | Referência a `research.contents` (dados de pesquisa do Scout) |
| `created_at` | timestamp | Data de criação |
| `updated_at` | timestamp | Última atualização |

## Labels importantes

| Label | Significado |
|---|---|
| `reels` | Conteúdo de reels para Instagram |
| `newsletter` | Newsletter por e-mail |
| `blog` | Post para o blog |
| `thread` | Thread para X (Twitter) |
| `carrossel` | Carrossel para Instagram/LinkedIn |
| `youtube` | Roteiro para vídeo YouTube |
| `prospeccao` | Prospecção outbound |

## Como cards são criados

1. **Pelo Atlas**: automaticamente durante planejamento de sprint. Atlas recebe uma missão e cria N cards sequenciais com dependências
2. **Pelo Bigu**: manualmente para demandas simples e diretas do CEO
3. **Via Mission Control**: o CEO pode criar cards diretamente pela interface

## Dependências

O campo `depends_on` é um array de UUIDs que referencia outros cards. Um card **só muda de `backlog` para `assigned`** quando **todas** as suas dependências estiverem com status `done`.

Exemplo: um card de criação de reel (`depends_on: [uuid-card-scout]`) só ficará disponível para o Vox quando o Scout terminar a pesquisa associada.
