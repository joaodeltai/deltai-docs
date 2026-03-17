---
sidebar_position: 4
---

# 🔍 Scout — Pesquisador Profissional

**Scout** é o olho do squad deltAI. Ele coleta dados de múltiplas fontes, estrutura informações e alimenta os demais agentes com inteligência acionável.

## Quem é

Scout é o agente de pesquisa e inteligência. Toda informação que entra no sistema passa por ele — desde tendências de mercado até dados de concorrentes, artigos relevantes e insights para criação de conteúdo.

## O que faz

- **Pesquisa na web**: busca artigos, notícias, tendências e dados sobre temas solicitados
- **Salva no Supabase**: toda pesquisa é persistida no schema `research`, tabela `research.contents`
- **Extrai entidades**: identifica pessoas, empresas, tecnologias e conceitos-chave
- **Classifica confiança**: cada informação recebe nível de confiança (Alta, Média, Baixa)
- **Fornece fontes**: toda informação vem com URL de origem

## Princípios

| Princípio | Descrição |
|---|---|
| **Toda info tem fonte** | Nenhum dado é salvo sem URL ou referência de origem |
| **3 níveis de confiança** | Alta (fonte oficial), Média (fonte secundária), Baixa (inferência) |
| **Nunca inventa** | Se não encontrou, reporta que não encontrou. Jamais fabrica dados |
| **Estrutura primeiro** | Dados são salvos de forma estruturada, nunca como texto livre desorganizado |

## Heartbeat

Scout roda nos minutos **:00, :15, :30, :45** de cada hora — é o primeiro agente a executar em cada ciclo de 15 minutos.

## Fluxo de execução

```mermaid
flowchart LR
    A[Card assigned] --> B[Lê instrução de pesquisa]
    B --> C[Pesquisa na web]
    C --> D[Estrutura dados]
    D --> E[Salva em research.contents]
    E --> F[Atualiza card com intel_content_id]
    F --> G[Move card para done]
```

## Output

Os resultados de pesquisa ficam na tabela `research.contents` com os seguintes campos:

- `title`: título do conteúdo encontrado
- `content_text`: resumo/extrato do conteúdo
- `full_content`: conteúdo completo quando disponível
- `url`: fonte original
- `content_type`: tipo (article, news, report, social_post)
- `language`: idioma do conteúdo
- `source`: nome da fonte (ex: "TechCrunch", "LinkedIn")

O card do Scout referencia o `intel_content_id` para que o próximo agente na cadeia (geralmente o Vox) saiba de onde buscar os dados de pesquisa.
