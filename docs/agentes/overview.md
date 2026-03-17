---
sidebar_position: 1
---

# Visão Geral dos Agentes

O sistema deltAI opera com **8 agentes especializados**, cada um com papel, personalidade e ciclo de execução próprios. Nenhum agente trabalha isolado — todos se comunicam exclusivamente via cards no Supabase.

## Tabela de Agentes

| Agente | Emoji | Papel | Nível | Heartbeat | Quando Acionar |
|---|---|---|---|---|---|
| **Bigu** | 🎯 | COO — Coordenação operacional | 1 (Liderança) | Sob demanda | Decisões operacionais, criação de missões |
| **Atlas** | 🗺️ | Planejador estratégico | 2 (Planejamento) | :02, :17, :32, :47 | Transformar objetivos em sprints e cards |
| **Scout** | 🔍 | Pesquisador profissional | 3 (Execução) | :00, :15, :30, :45 | Coleta de dados, pesquisa de mercado, inteligência |
| **Vox** | ✍️ | Criador de conteúdo | 3 (Execução) | :04, :19, :34, :49 | Produção de reels, newsletters, blogs, threads |
| **Forge** | 🏗️ | Arquiteto técnico de MVP | 3 (Execução) | :07, :22, :37, :52 | Especificação técnica de produtos |
| **Sentinel** | 🛡️ | QA — Controle de qualidade | 3 (Execução) | :06, :21, :36, :51 | Revisão e aprovação de entregas |
| **Zito** | 🎓 | Criador de cursos | 3 (Execução) | :10, :25, :40, :55 | Estruturação de cursos e materiais educacionais |
| **Studlingo** | 📚 | Coordenador do Studify | 3 (Execução) | :12, :27, :42, :57 | Gestão do produto SaaS Studify |

## Fluxo de Comunicação

```mermaid
sequenceDiagram
    participant CEO as 👤 CEO
    participant Bigu as 🎯 Bigu
    participant Atlas as 🗺️ Atlas
    participant Exec as 🔍🏗️✍️ Executores
    participant Sentinel as 🛡️ Sentinel

    CEO->>Bigu: Missão via Telegram
    Bigu->>Atlas: Cria card de planejamento
    Atlas->>Exec: Cria cards para executores
    Exec->>Exec: Processa cards no heartbeat
    Exec->>Sentinel: Card vai para review
    Sentinel->>CEO: Aprovado ou devolvido
```

## Regra dos Heartbeats

Cada agente roda em um **cron job** com intervalos de 15 minutos, escalonados para evitar colisão. O ciclo de cada heartbeat:

1. **Consulta** `cards` no Supabase onde `assigned_to = agent_name` e `status IN ('assigned', 'doing')`
2. **Se não há cards**: registra heartbeat vazio e dorme
3. **Se há card `assigned`**: move para `doing` e começa a processar
4. **Se há card `doing`**: continua processando (para tarefas longas)
5. **Ao terminar**: salva resultado em `card_history`, move card para `review` (ou `done` se não precisa revisão)

## Princípios Gerais

- **Autonomia com limites**: cada agente decide como executar, mas nunca extrapola seu escopo
- **Rastreabilidade total**: toda ação gera registro em `card_history`
- **Sem comunicação direta**: agentes não conversam entre si — tudo passa por cards
- **Fail-safe**: se um agente falha, o card fica em `doing` e será retentado no próximo heartbeat
