---
sidebar_position: 1
---

# O que é o Mission Control

O **Mission Control** é o dashboard centralizado que gerencia toda a operação do sistema deltAI. É a interface onde o CEO acompanha agentes, tarefas, conteúdos, pesquisas e métricas em tempo real.

## Acesso

**URL**: https://mission-control-alpha-gray.vercel.app

## Stack Tecnológica

| Tecnologia | Função |
|---|---|
| Next.js 14 | Framework React com App Router |
| React 18 | Biblioteca de UI |
| Tailwind CSS | Estilização utility-first |
| shadcn/ui | Componentes de interface |
| Supabase | Banco de dados e autenticação |
| Vercel | Hospedagem e deploy |

## Seções Disponíveis

| Seção | Descrição |
|---|---|
| **Dashboard** | Visão geral com métricas e atividade recente |
| **Tarefas** | Lista de tasks (missões) criadas pelo CEO |
| **Kanban** | Board visual com cards em diferentes status |
| **Atividade** | Timeline de ações dos agentes (card_history) |
| **Agentes** | Status e heartbeats de cada agente |
| **Intel Feed** | Pesquisas coletadas pelo Scout |
| **Memória** | Sistema de memória persistente dos agentes |
| **Pesquisa** | Interface para buscar em research.contents |
| **Conteúdos** | Conteúdos produzidos pelo Vox |
| **Cron Jobs** | Status dos heartbeats e execuções agendadas |
| **Prospecção** | Gestão de prospecção outbound via WhatsApp |
| **SaaS Research** | Pesquisa de ideias de SaaS e análise de mercado |
| **Configurações** | Configurações do sistema |

## Repositório

O código-fonte do Mission Control está em **GitHub**: [quintanafn/mission-control](https://github.com/quintanafn/mission-control)

## Arquitetura

```mermaid
graph LR
    MC[Mission Control - Next.js] --> SB[Supabase]
    SB --> Cards[cards]
    SB --> History[card_history]
    SB --> Research[research.contents]
    SB --> Projects[projects]
    SB --> Tasks[tasks]
    OC[OpenClaw - Agentes] --> SB
    CEO["👤 CEO"] --> MC
    CEO --> TG[Telegram]
    TG --> Bigu["🎯 Bigu"]
    Bigu --> OC
```
