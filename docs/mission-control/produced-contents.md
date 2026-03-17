---
sidebar_position: 6
---

# Conteúdos Produzidos

Todos os conteúdos criados pelo Vox ficam armazenados no sistema e passam por um fluxo de aprovação antes da publicação.

## Onde ficam os conteúdos

Os conteúdos produzidos pelo Vox são salvos em dois locais:

1. **`output_data` do card**: campo JSONB que contém o conteúdo completo produzido
2. **`card_history`**: histórico de todas as versões e alterações do conteúdo

## Fluxo de aprovação

Quando o Vox termina de produzir um conteúdo, o card é movido para status `review`. A partir daí:

1. **Sentinel revisa** (se configurado): aplica checklist de qualidade e atribui score
2. **CEO aprova**: verifica o conteúdo final no Mission Control
3. **Publicação**: feita manualmente pelo CEO após aprovação

```mermaid
flowchart LR
    Vox["✍️ Vox produz"] --> Review[Card em 'review']
    Review --> Sentinel["🛡️ Sentinel revisa"]
    Sentinel --> CEO["👤 CEO aprova"]
    CEO --> Publish[Publicação manual]
```

## Tipos de conteúdo

| Tipo | Plataforma | Formato |
|---|---|---|
| `reels` | Instagram | Roteiro de vídeo curto (30-60s) |
| `newsletter` | E-mail | Texto completo com subject e preheader |
| `blog` | Site/blog | Post completo com SEO |
| `thread` | X (Twitter) | Sequência de tweets (5-10) |
| `carrossel` | Instagram/LinkedIn | Texto para cada slide (5-10) |
| `youtube` | YouTube | Roteiro completo com timestamps |

## Visualizando no Mission Control

Na seção **Conteúdos** do Mission Control:

- **Lista** todos os conteúdos produzidos com status
- **Filtra** por tipo, data e status de aprovação
- **Preview** do conteúdo completo
- **Ações**: aprovar, reprovar, editar antes de publicar
