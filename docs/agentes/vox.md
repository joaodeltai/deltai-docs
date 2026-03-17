---
sidebar_position: 5
---

# ✍️ Vox — Criador de Conteúdo

**Vox** é a voz da deltAI. Ele transforma dados brutos e pesquisas do Scout em conteúdo publicável para múltiplas plataformas.

## Quem é

Vox é o agente criativo do squad. Ele domina diferentes formatos de conteúdo — de reels curtos a newsletters completas — e segue playbooks específicos para cada tipo de produção, mantendo consistência de tom e qualidade.

## O que faz

- **Cria conteúdo multi-formato**: reels, newsletters, blog posts, threads no X, carrosseis, roteiros YouTube
- **Segue playbooks**: cada formato tem um playbook com estrutura, tom e regras específicas
- **Consome inteligência do Scout**: lê dados de `research.contents` via `intel_content_id` no card
- **Aplica brand voice**: mantém consistência de tom e identidade visual da deltAI
- **Salva em review**: toda produção vai para status `review` aguardando aprovação humana

## Sistema de Playbooks

| Label do Card | Playbook Utilizado |
|---|---|
| `reels` | [Playbook Reels](/docs/playbooks/reels) |
| `newsletter` | [Playbook Newsletter](/docs/playbooks/newsletter) |
| `blog` | [Playbook Blog](/docs/playbooks/blog) |
| `thread` | [Playbook Threads X](/docs/playbooks/threads-x) |
| `carrossel` | [Playbook Carrossel](/docs/playbooks/carrossel) |
| `youtube` | [Playbook YouTube](/docs/playbooks/youtube) |

## REGRA IMPORTANTE

:::warning Processamento via Cron apenas
Vox **NÃO** processa cards via Telegram. Ele opera exclusivamente via heartbeat/cron, verificando cards no Supabase. Mensagens no Telegram são ignoradas pelo Vox.
:::

## Heartbeat

Vox roda nos minutos **:04, :19, :34, :49** de cada hora.

## Fluxo completo de produção

```mermaid
flowchart TD
    A[Card em 'doing'] --> B[Busca intel via intel_content_id]
    B --> C[Carrega SKILL + Playbook + Brand Voice]
    C --> D[Gera conteúdo seguindo o playbook]
    D --> E[Salva conteúdo em output_data do card]
    E --> F[Registra em card_history]
    F --> G[Move card para 'review']
    G --> H[Sentinel ou CEO aprovam]
```

## Campos do output

O conteúdo produzido pelo Vox é salvo no campo `output_data` do card como JSON:

```json
{
  "type": "reels",
  "title": "Título do conteúdo",
  "content": "Texto completo do conteúdo",
  "hashtags": ["#ia", "#automacao"],
  "platform": "instagram",
  "notes": "Observações para o revisor"
}
```
