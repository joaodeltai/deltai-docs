---
sidebar_position: 1
---

# Skill — Typefully

A skill **Typefully** permite que agentes (principalmente o Vox) agendem e publiquem posts no X (Twitter), LinkedIn, Threads e Bluesky através da API v2 do Typefully.

## Quando usar

- Publicar ou agendar threads e posts no X
- Publicar no LinkedIn
- Cross-posting para Threads e Bluesky
- Quando o conteúdo é primariamente texto (sem vídeo/imagem obrigatória)

## Setup

| Variável | Descrição |
|---|---|
| `TYPEFULLY_API_KEY` | Chave de API do Typefully (obtida em typefully.com/settings/api) |

## Fluxo básico

```mermaid
sequenceDiagram
    participant Vox as ✍️ Vox
    participant TF as Typefully API
    participant Social as 🌐 Redes Sociais

    Vox->>TF: GET /social-sets (listar contas conectadas)
    TF-->>Vox: Lista de social sets
    Vox->>TF: POST /drafts (criar draft com conteúdo)
    TF-->>Vox: Draft criado
    Vox->>TF: POST /drafts/:id/publish (publicar/agendar)
    TF-->>Vox: Confirmação
    TF->>Social: Post publicado
```

## Endpoints principais

| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/social-sets` | Lista contas/perfis conectados |
| `POST` | `/drafts` | Cria um novo draft (rascunho) |
| `GET` | `/drafts/:id` | Consulta status de um draft |
| `POST` | `/drafts/:id/publish` | Publica ou agenda o draft |

## Typefully vs AdaptlyPost

| Critério | Typefully | AdaptlyPost |
|---|---|---|
| **Melhor para** | X, LinkedIn, Threads, Bluesky | Instagram, TikTok, multi-plataforma |
| **Formato forte** | Texto, threads | Imagem, vídeo, stories |
| **Agendamento** | Sim, com fila inteligente | Sim, por horário |
| **Threads** | Nativo e otimizado | Não suporta |
