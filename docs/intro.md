---
sidebar_position: 1
---

# O que é o Sistema deltAI

O **deltAI** é um sistema de agentes de inteligência artificial que opera a empresa deltAI de forma autônoma. Cada agente possui um papel específico, se comunica via banco de dados (Supabase) e é orquestrado pelo **Mission Control** — um dashboard centralizado que gerencia toda a operação.

## Arquitetura do Squad

O sistema segue uma hierarquia clara inspirada em estrutura corporativa:

```mermaid
graph TD
    CEO["👤 João Quintana - CEO"] --> Bigu["🎯 Bigu - COO"]
    Bigu --> Atlas["🗺️ Atlas - Planejador"]
    Atlas --> Scout["🔍 Scout - Pesquisador"]
    Atlas --> Vox["✍️ Vox - Conteúdo"]
    Atlas --> Forge["🏗️ Forge - Arquiteto MVP"]
    Atlas --> Sentinel["🛡️ Sentinel - QA"]
    Atlas --> Zito["🎓 Zito - Cursos"]
    Atlas --> Studlingo["📚 Studlingo - Studify"]
    Scout --> Vox
    Vox --> Sentinel
    Forge --> Sentinel
```

## Como Funciona

O sistema opera com base em **heartbeats** — ciclos automáticos onde cada agente:

1. **Acorda** em intervalos regulares (a cada 15 minutos, em horários escalonados)
2. **Verifica** se há cards (tarefas) atribuídos a ele no Supabase
3. **Executa** a tarefa seguindo seu SOUL (instruções de personalidade) e SKILLs (capacidades técnicas)
4. **Registra** o resultado em `card_history` e atualiza o status do card
5. **Dorme** até o próximo heartbeat

Toda a comunicação entre agentes acontece via **cards** no banco de dados. Um agente nunca fala diretamente com outro — ele cria ou atualiza cards que serão processados no próximo ciclo do agente destinatário.

## Stack Principal

| Componente | Tecnologia | Função |
|---|---|---|
| Orquestrador | OpenClaw | Executa agentes via cron, gerencia contexto e ferramentas |
| Banco de Dados | Supabase (PostgreSQL) | Armazena cards, histórico, pesquisas, projetos |
| Dashboard | Next.js + Tailwind + shadcn/ui | Mission Control — interface de gestão |
| Deploy | Vercel | Hospedagem do Mission Control |
| Repositório | GitHub | Código-fonte em `quintanafn/mission-control` |

## Navegação

- **[Agentes](/docs/agentes/overview)** — conheça cada agente, seu papel e como funciona
- **[Mission Control](/docs/mission-control/overview)** — o dashboard que centraliza tudo
- **[Playbooks](/docs/playbooks/newsletter)** — templates de conteúdo que o Vox segue
- **[Skills](/docs/skills/supabase)** — capacidades técnicas dos agentes
- **[API & Integrações](/docs/api/supabase-schema)** — schema do banco e integrações externas
