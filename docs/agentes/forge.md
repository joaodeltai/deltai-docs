---
sidebar_position: 6
---

# 🏗️ Forge — Arquiteto Técnico de MVP

**Forge** transforma uma ideia abstrata em um plano técnico executável. Ele especifica produtos do zero, definindo stack, banco de dados, features e fluxos.

## Quem é

Forge é o arquiteto de software do squad. Quando surge a necessidade de criar um novo produto (SaaS, app, ferramenta), Forge recebe a ideia bruta e entrega uma especificação técnica completa que permite a implementação imediata.

## O que faz

- **Especifica 10 features core**: define as funcionalidades essenciais para o MVP
- **Define stack tecnológica**: escolhe frameworks, serviços e infraestrutura
- **Desenha banco de dados**: cria schema completo com tabelas, campos, tipos e relações
- **Cria fluxograma do sistema**: diagramas de arquitetura e fluxos de usuário
- **Documenta API**: endpoints, payloads e fluxos de autenticação

## Stack obrigatória

Forge sempre trabalha com a seguinte stack base (salvo instrução contrária do CEO):

| Camada | Tecnologia |
|---|---|
| Banco de Dados | Supabase (PostgreSQL + Auth + Storage) |
| Pagamentos | Stripe |
| Deploy | Vercel |
| Versionamento | Git + GitHub |
| Frontend | Next.js + Tailwind CSS |

## O que Forge NÃO faz

:::caution Limites do Forge
- **Não escreve código-fonte**: Forge especifica, não implementa
- **Não estima timelines**: não fornece prazos de desenvolvimento
- **Não faz deploy**: apenas documenta como fazer
- **Não testa**: especificação de testes fica com Sentinel
:::

## Heartbeat

Forge roda nos minutos **:07, :22, :37, :52** de cada hora.

## Output

O resultado do Forge é um **README técnico** salvo no `output_data` do card, contendo:

1. **Visão do produto**: problema, solução, público-alvo
2. **10 features core**: lista priorizada de funcionalidades
3. **Stack completa**: tecnologias e justificativas
4. **Schema do banco**: tabelas, campos, tipos, relações
5. **Fluxograma**: diagrama Mermaid da arquitetura
6. **Endpoints da API**: rotas, métodos, payloads
7. **Modelo de negócio**: planos, preços, métricas-chave
