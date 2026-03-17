---
sidebar_position: 3
---

# Skill — Supabase

O **Supabase** é o banco de dados central do sistema deltAI. Todos os agentes leem e escrevem dados via REST API do Supabase (PostgREST).

## Como o sistema usa

O Supabase serve como:
- **Banco de dados principal**: cards, histórico, projetos, tasks
- **Repositório de pesquisa**: schema `research` com dados coletados pelo Scout
- **Autenticação**: login do Mission Control via Supabase Auth
- **Storage**: arquivos e mídias quando necessário

## Schemas utilizados

| Schema | Função | Tabelas principais |
|---|---|---|
| `public` | Dados operacionais do sistema | cards, card_history, tasks, projects, mentions |
| `research` | Dados de pesquisa e inteligência | contents |
| `saas_research` | Pesquisa de ideias de SaaS | ideas, reports, signals |

## Operações comuns via REST API

### Buscar cards atribuídos a um agente

```bash
GET /rest/v1/cards?assigned_to=eq.vox&status=in.(assigned,doing)
```

### Atualizar status de um card

```bash
PATCH /rest/v1/cards?id=eq.{uuid}
Content-Type: application/json

{ "status": "doing" }
```

### Inserir registro em card_history

```bash
POST /rest/v1/card_history
Content-Type: application/json

{
  "card_id": "{uuid}",
  "agent": "vox",
  "action": "content_created",
  "details": { "type": "reels", "content": "..." }
}
```

### Buscar pesquisa pelo ID

```bash
GET /rest/v1/rpc/... ou
GET /rest/v1/contents?id=eq.{uuid}&select=*
```
(Usando schema header: `Accept-Profile: research`)

## Variáveis de ambiente

| Variável | Descrição |
|---|---|
| `SUPABASE_URL` | URL do projeto Supabase (ex: `https://xxx.supabase.co`) |
| `SUPABASE_SERVICE_KEY` | Service role key (acesso completo, apenas backend) |
| `SUPABASE_ANON_KEY` | Chave pública (usada no frontend com RLS) |

## Boas práticas

- Sempre usar `service_role` key nos agentes (backend) — nunca a `anon` key
- Incluir header `Prefer: return=representation` para receber o objeto criado/atualizado
- Usar `Accept-Profile` header para acessar schemas diferentes de `public`
- Logs e histórico sempre em `card_history`, nunca sobrescrever dados em `cards`
