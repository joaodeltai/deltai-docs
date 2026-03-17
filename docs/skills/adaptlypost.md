---
sidebar_position: 2
---

# Skill — AdaptlyPost

A skill **AdaptlyPost** permite publicação de conteúdo em até 9 plataformas sociais simultaneamente, com foco em formatos visuais (imagens, vídeos, stories).

## Quando usar

- Publicar reels, stories e posts no Instagram
- Publicar vídeos no TikTok
- Cross-posting multi-plataforma com imagem/vídeo
- Quando o conteúdo tem componente visual forte

## Plataformas suportadas

| Plataforma | Formatos |
|---|---|
| Instagram | Feed, Reels, Stories |
| X (Twitter) | Tweets com mídia |
| TikTok | Vídeos |
| LinkedIn | Posts e artigos |
| Facebook | Posts e stories |
| Pinterest | Pins |
| YouTube | Shorts |
| Threads | Posts |
| Bluesky | Posts |

## Setup

| Variável | Descrição |
|---|---|
| `ADAPTLYPOST_API_KEY` | Chave de API do AdaptlyPost |

## Fluxo básico

```mermaid
sequenceDiagram
    participant Vox as ✍️ Vox
    participant AP as AdaptlyPost API
    participant Plat as 🌐 Plataformas

    Vox->>AP: GET /accounts (listar contas)
    AP-->>Vox: Lista de contas conectadas
    Vox->>AP: POST /posts (criar post com mídia)
    AP-->>Vox: Post criado
    AP->>Plat: Distribui para plataformas selecionadas
```

## Quando usar AdaptlyPost vs Typefully

Use **AdaptlyPost** quando:
- O conteúdo tem imagem ou vídeo como elemento principal
- Precisa publicar no Instagram, TikTok ou Pinterest
- Quer cross-posting visual em múltiplas plataformas

Use **Typefully** quando:
- O conteúdo é primariamente texto
- Está criando threads no X
- Quer usar a fila inteligente de agendamento
