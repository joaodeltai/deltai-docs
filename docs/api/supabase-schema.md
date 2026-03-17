---
sidebar_position: 1
---

# Schema do Banco de Dados

O sistema deltAI utiliza o Supabase (PostgreSQL) como banco de dados central. Os dados estão organizados em 3 schemas: `public`, `research` e `saas_research`.

## Schema `public`

### Tabela `cards`

Unidade básica de trabalho do sistema.

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | uuid | Identificador único (PK) |
| `title` | text | Título da tarefa |
| `description` | text | Instruções detalhadas para o agente |
| `status` | text | backlog, assigned, doing, review, done, blocked, cancelled |
| `assigned_to` | text | Nome do agente (scout, vox, forge, sentinel, atlas, zito, studlingo) |
| `labels` | text[] | Categorias do card |
| `project_id` | uuid | FK para projects |
| `depends_on` | uuid[] | IDs de cards que precisam estar done |
| `output_data` | jsonb | Resultado da execução |
| `intel_content_id` | uuid | FK para research.contents |
| `priority` | text | low, medium, high, urgent |
| `created_at` | timestamptz | Data de criação |
| `updated_at` | timestamptz | Última atualização |

### Tabela `card_history`

Histórico de todas as ações realizadas em cards.

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | uuid | PK |
| `card_id` | uuid | FK para cards |
| `agent` | text | Agente que realizou a ação |
| `action` | text | Tipo de ação (status_change, content_created, review, etc.) |
| `details` | jsonb | Dados adicionais da ação |
| `created_at` | timestamptz | Timestamp da ação |

### Tabela `tasks`

Missões de alto nível.

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | uuid | PK |
| `title` | text | Título da missão |
| `description` | text | Descrição detalhada |
| `status` | text | planning, in_progress, review, done, blocked |
| `project_id` | uuid | FK para projects |
| `created_at` | timestamptz | Data de criação |

### Tabela `projects`

Projetos que agrupam cards.

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | uuid | PK |
| `name` | text | Nome do projeto |
| `slug` | text | Identificador curto |
| `description` | text | Descrição |
| `status` | text | active, paused |
| `color` | text | Cor para visualização |
| `icon` | text | Emoji/ícone |
| `created_at` | timestamptz | Data de criação |

### Tabela `mentions`

Menções e referências encontradas pelo Scout.

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | uuid | PK |
| `entity` | text | Nome da entidade mencionada |
| `context` | text | Contexto da menção |
| `source_url` | text | URL de origem |
| `created_at` | timestamptz | Data de coleta |

### Tabelas de prospecção

| Tabela | Descrição |
|---|---|
| `prospect_contacts` | Contatos para prospecção outbound |
| `prospect_lists` | Listas de prospecção segmentadas |
| `prospect_flows` | Fluxos de automação de prospecção |
| `prospect_broadcasts` | Campanhas de broadcast via WhatsApp |
| `prospect_broadcast_logs` | Logs de envio de cada broadcast |

## Schema `research`

### Tabela `research.contents`

Conteúdos coletados pelo Scout.

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | uuid | PK |
| `title` | text | Título do conteúdo |
| `content_text` | text | Resumo/extrato |
| `full_content` | text | Conteúdo completo |
| `url` | text | Fonte original |
| `content_type` | text | article, news, report, social_post, video |
| `language` | text | Idioma (pt, en, es) |
| `source` | text | Nome da fonte |
| `used_by_vox` | boolean | Se já foi utilizado |
| `created_at` | timestamptz | Data de coleta |

## Schema `saas_research`

### Tabela `saas_research.ideas`

Ideias de SaaS coletadas e analisadas.

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | uuid | PK |
| `name` | text | Nome da ideia |
| `description` | text | Descrição do conceito |
| `market` | text | Mercado-alvo |
| `score` | integer | Score de viabilidade (0-100) |
| `status` | text | new, analyzed, approved, rejected |
| `created_at` | timestamptz | Data de criação |

### Tabela `saas_research.reports`

Relatórios de análise de ideias.

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | uuid | PK |
| `idea_id` | uuid | FK para ideas |
| `report_data` | jsonb | Dados completos do relatório |
| `created_at` | timestamptz | Data de geração |

### Tabela `saas_research.signals`

Sinais de mercado detectados.

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | uuid | PK |
| `signal_type` | text | Tipo do sinal (trend, complaint, opportunity) |
| `content` | text | Descrição do sinal |
| `source` | text | Fonte |
| `created_at` | timestamptz | Data de detecção |

### Views

| View | Descrição |
|---|---|
| `saas_research.dashboard_stats` | Estatísticas agregadas para o dashboard |
| `saas_research.ideas_with_report` | Join de ideas com seus reports |
