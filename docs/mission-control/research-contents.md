---
sidebar_position: 5
---

# Research Contents — Intel Feed

O **Intel Feed** é o repositório de inteligência do sistema deltAI. Toda pesquisa coletada pelo Scout é armazenada de forma estruturada no schema `research` do Supabase.

## Schema `research`

O schema `research` é separado do schema `public` para isolar dados de pesquisa dos dados operacionais. A tabela principal é `research.contents`.

## Tabela `research.contents`

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | UUID | Identificador único |
| `title` | text | Título do conteúdo coletado |
| `content_text` | text | Resumo ou extrato do conteúdo |
| `full_content` | text | Conteúdo completo (quando disponível) |
| `url` | text | URL da fonte original |
| `content_type` | text | Tipo: article, news, report, social_post, video |
| `language` | text | Idioma do conteúdo (pt, en, es) |
| `source` | text | Nome da fonte (ex: "TechCrunch", "LinkedIn") |
| `used_by_vox` | boolean | Se o conteúdo já foi utilizado pelo Vox |
| `created_at` | timestamp | Data de coleta |

## Como funciona

```mermaid
sequenceDiagram
    participant Atlas as 🗺️ Atlas
    participant Scout as 🔍 Scout
    participant DB as 🗄️ Supabase
    participant Vox as ✍️ Vox

    Atlas->>Scout: Card: "Pesquisar [tema]"
    Scout->>Scout: Pesquisa na web
    Scout->>DB: Salva em research.contents
    Scout->>DB: Atualiza card com intel_content_id
    Scout->>DB: Move card para done
    Note over DB: Card do Vox depende do card do Scout
    DB->>Vox: Card liberado (dependência OK)
    Vox->>DB: Lê research.contents via intel_content_id
    Vox->>Vox: Cria conteúdo baseado na pesquisa
```

## Acessando no Mission Control

Na seção **Intel Feed** do Mission Control, é possível:

- **Listar** todas as pesquisas coletadas, ordenadas por data
- **Filtrar** por tipo, fonte ou idioma
- **Buscar** por palavras-chave no título ou conteúdo
- **Ver detalhes**: conteúdo completo, fonte e se já foi usado pelo Vox
