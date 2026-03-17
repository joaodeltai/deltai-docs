---
sidebar_position: 2
---

# Integrações

O sistema deltAI se conecta a diversas plataformas e serviços para operar de forma autônoma. Abaixo está a lista completa de integrações.

## Infraestrutura Core

| Serviço | Função | Status |
|---|---|---|
| **Supabase** | Banco de dados principal (PostgreSQL), autenticação, storage | Ativo |
| **OpenClaw** | Orquestrador de agentes — executa heartbeats, gerencia contexto e ferramentas | Ativo |
| **Vercel** | Deploy e hospedagem do Mission Control | Ativo |
| **GitHub** | Repositório de código (`quintanafn/mission-control`) | Ativo |

## Comunicação

| Serviço | Função | Status |
|---|---|---|
| **Telegram** | Canal de comunicação entre CEO e Bigu — comando e controle | Ativo |
| **WhatsApp (Baileys)** | Prospecção outbound — envio de mensagens automatizadas para leads | Ativo |

## Publicação de Conteúdo

| Serviço | Função | Plataformas | Status |
|---|---|---|---|
| **Typefully** | Agendamento e publicação de posts texto | X, LinkedIn, Threads, Bluesky | Ativo |
| **AdaptlyPost** | Publicação multi-plataforma com mídia | Instagram, TikTok, X, LinkedIn, Facebook, Pinterest, YouTube, Threads, Bluesky | Ativo |

## Pagamentos

| Serviço | Função | Status |
|---|---|---|
| **Stripe** | Processamento de pagamentos para SaaS (Studify, Lovmap) | Planejado |

## Diagrama de Integrações

```mermaid
graph TD
    OC[OpenClaw] --> SB[Supabase]
    OC --> TG[Telegram]
    OC --> WA[WhatsApp/Baileys]

    MC[Mission Control] --> SB
    MC --> VR[Vercel]
    MC --> GH[GitHub]

    Vox["✍️ Vox"] --> TF[Typefully]
    Vox --> AP[AdaptlyPost]
    TF --> X[X/Twitter]
    TF --> LI[LinkedIn]
    TF --> TH[Threads]
    TF --> BS[Bluesky]
    AP --> IG[Instagram]
    AP --> TT[TikTok]
    AP --> YT[YouTube Shorts]
    AP --> FB[Facebook]
    AP --> PI[Pinterest]

    SaaS[SaaS Products] -.-> ST[Stripe]
```

## Variáveis de Ambiente

Todas as integrações são configuradas via variáveis de ambiente no OpenClaw:

| Variável | Serviço |
|---|---|
| `SUPABASE_URL` | Supabase |
| `SUPABASE_SERVICE_KEY` | Supabase |
| `SUPABASE_ANON_KEY` | Supabase |
| `TYPEFULLY_API_KEY` | Typefully |
| `ADAPTLYPOST_API_KEY` | AdaptlyPost |
| `TELEGRAM_BOT_TOKEN` | Telegram |
| `TELEGRAM_CHAT_ID` | Telegram |
| `GITHUB_TOKEN` | GitHub |
| `STRIPE_SECRET_KEY` | Stripe (futuro) |
