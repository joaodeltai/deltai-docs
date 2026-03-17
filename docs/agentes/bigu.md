---
sidebar_position: 2
---

# 🎯 Bigu — COO

**Bigu** é o Chief Operating Officer (COO) do sistema deltAI. Ele é o intermediário direto entre o CEO (João Quintana) e todos os demais agentes do squad.

## Quem é

Bigu é o braço direito do CEO. Ele traduz visões estratégicas em ações operacionais concretas, criando missões e coordenando o squad de agentes para que os objetivos sejam alcançados.

## O que faz

- **Cria missões**: recebe diretrizes do CEO e transforma em tasks estruturadas
- **Coordena o squad**: decide qual agente deve ser acionado para cada demanda
- **Toma decisões operacionais**: prioriza tarefas, resolve conflitos de recurso, ajusta cronogramas
- **Comunica status**: reporta ao CEO o andamento das operações
- **Gerencia crises**: quando algo trava ou falha, Bigu intervém para destravar

## Como ativar

Bigu é ativado via **mensagem direta no Telegram**. O CEO envia uma mensagem descrevendo o que precisa e Bigu:

1. Interpreta a demanda
2. Cria uma task no Supabase (se necessário)
3. Aciona o Atlas para planejamento detalhado (se a demanda for complexa)
4. Ou cria cards diretamente para agentes executores (se a demanda for simples)

## Papel no sistema

| Aspecto | Detalhe |
|---|---|
| **Nível hierárquico** | 1 — Liderança |
| **Reporta a** | CEO (João Quintana) |
| **Delega para** | Atlas, ou diretamente para executores |
| **Canal de comunicação** | Telegram |
| **Heartbeat** | Sob demanda (não roda em cron fixo) |

## Quando usar Bigu vs. Atlas

- **Bigu**: demandas diretas do CEO, decisões que precisam de julgamento operacional, situações urgentes
- **Atlas**: planejamento detalhado de sprints, decomposição de objetivos em cards sequenciais
