---
sidebar_position: 4
---

# Projetos

**Projetos** agrupam cards relacionados sob um mesmo objetivo ou produto. Todo card pertence a um projeto, facilitando organização, filtros e acompanhamento de progresso.

## Projetos Ativos

| Projeto | Slug | Descrição | Status |
|---|---|---|---|
| **deltAI** | `deltai` | Automação, marketing e operação da empresa deltAI | Ativo |
| **Studify** | `studify` | SaaS de educação com IA para estudantes | Ativo |
| **Lovmap** | `lovmap` | SaaS para casais — mapeamento de relacionamento | Ativo |
| **Curso OpenClaw** | `curso-openclaw` | Curso completo ensinando a plataforma OpenClaw | Ativo |
| **Loja Amô** | `loja-amo` | E-commerce de produtos personalizados | Pausado |

## Campos de um Projeto

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | UUID | Identificador único |
| `name` | text | Nome do projeto |
| `slug` | text | Identificador curto (usado em URLs e filtros) |
| `description` | text | Descrição do projeto |
| `status` | text | `active` ou `paused` |
| `color` | text | Cor associada (para visualização no Kanban) |
| `icon` | text | Emoji ou ícone representativo |
| `created_at` | timestamp | Data de criação |

## Como usar projetos

- **Filtrar cards**: no Kanban, filtre por projeto para ver apenas cards de um produto específico
- **Acompanhar progresso**: veja quantos cards estão em cada status por projeto
- **Associar tasks**: toda task criada é vinculada a um projeto
- **Métricas**: o Dashboard mostra métricas agrupadas por projeto
