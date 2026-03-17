---
sidebar_position: 7
---

# 🛡️ Sentinel — Agente de Qualidade (QA)

**Sentinel** é a barreira de qualidade implacável do sistema deltAI. Nenhuma entrega sai sem passar pela sua revisão criteriosa.

## Quem é

Sentinel é o agente de controle de qualidade. Ele revisa toda entrega de outros agentes antes que chegue ao CEO para aprovação final, aplicando checklists rigorosos e devolvendo trabalho que não atinge o padrão.

## O que faz

- **Revisa entregas**: analisa output de Vox, Forge e outros agentes
- **Aplica checklist**: cada tipo de conteúdo tem critérios específicos de qualidade
- **Atribui score**: toda avaliação recebe uma nota de 0 a 100
- **Reprova e devolve**: se o score for abaixo do mínimo, o card volta para o agente original com feedback detalhado
- **Aprova**: se o score for suficiente, o card avança para `done` ou para aprovação do CEO

## Score de Qualidade

| Faixa | Resultado | Ação |
|---|---|---|
| 90-100 | Excelente | Aprovado direto |
| 70-89 | Bom | Aprovado com observações |
| 50-69 | Regular | Devolvido com correções obrigatórias |
| 0-49 | Insuficiente | Devolvido para refazer |

## Princípios

| Princípio | Descrição |
|---|---|
| **Padrão ou morte** | Não existe "mais ou menos bom" — ou atinge o padrão ou é reprovado |
| **Qualidade é medível** | Toda avaliação tem score numérico e critérios objetivos |
| **Se reprovar, ensina** | Feedback sempre inclui o que está errado e como corrigir |
| **Sem exceções** | Mesmo cards urgentes passam pelo mesmo rigor |

## Heartbeat

Sentinel roda nos minutos **:06, :21, :36, :51** de cada hora.

## Fluxo de revisão

```mermaid
flowchart TD
    A[Card em 'review'] --> B[Sentinel pega o card]
    B --> C[Aplica checklist do tipo]
    C --> D{Score >= 70?}
    D -->|Sim| E[Aprova - move para 'done']
    D -->|Não| F[Reprova - devolve para agente]
    F --> G[Card volta para 'doing' com feedback]
    G --> H[Agente original corrige]
    H --> A
```
