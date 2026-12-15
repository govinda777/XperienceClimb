# Infraestrutura Sanity como Código (IaC) & Guia de CORS — Xperience Climb

Este documento explica **como toda a infraestrutura do Sanity CMS é gerenciada como código** no projeto **Xperience Climb** (`projectId: 43m62r6e`) e detalha **o papel de cada origem de CORS**, dos datasets (`production` e `staging`), dos tokens e do acesso automático para **Preview Deployments da Vercel**.

- **Manifesto Declarativo:** [`sanity/sanity.infrastructure.json`](../sanity/sanity.infrastructure.json)
- **CLI de Provisionamento (IaC):** [`scripts/sanity/provision-sanity.mjs`](../scripts/sanity/provision-sanity.mjs)
- **CLI de Seed Idempotente:** [`scripts/sanity/seed-sanity.mjs`](../scripts/sanity/seed-sanity.mjs)
- **ADR de Arquitetura:** [ADR 0004 — Migração para Sanity CMS](./adr/0004-migracao-conteudo-sanity-cms.md)

---

## 1. Como Funcionam as Origens de CORS no Sanity

O **CORS (Cross-Origin Resource Sharing)** no Sanity controla **quais domínios de navegador (origem HTTP)** podem fazer requisições diretas à API do Sanity (`https://43m62r6e.api.sanity.io` e `https://43m62r6e.apicdn.sanity.io`).

### Quando o CORS entra em ação (e quando NÃO entra)

| Contexto de Acesso                                                                                   |      Passa por CORS?      | Como funciona no Xperience Climb                                                                                                                                                                           |
| :--------------------------------------------------------------------------------------------------- | :-----------------------: | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Leitura Server-Side do Next.js** (SSR, SSG, ISR, `sitemap.ts`, `generateMetadata`, Route Handlers) |          **Não**          | Requisições servidor-para-servidor usam `SANITY_API_READ_TOKEN` no backend; o navegador do visitante nunca chama a API do Sanity diretamente.                                                              |
| **Sanity Studio no Navegador** (`/studio` embarcado no Next.js ou Studio standalone na porta `3333`) | **Sim (com credenciais)** | O browser do editor (Marcos/time) envia cookies/sessão autenticada ao Sanity; exige a origem cadastrada com **`allowCredentials: true`**.                                                                  |
| **Preview Deployments da Vercel** (branches diferentes da `main`, ex.: `feat/*`, `fix/*`)            | **Sim (com credenciais)** | Cada branch/PR na Vercel gera uma URL dinâmica (`https://xperience-climb-<hash>-<team>.vercel.app`). O padrão wildcard permite abrir `/studio` e testar em qualquer branch sem cadastrar URLs manualmente. |
| **CLI de Seed e Provisionamento** (`npm run sanity:seed:*`, `npm run sanity:provision`)              |          **Não**          | Scripts Node.js executam fora do navegador usando token Bearer.                                                                                                                                            |

### Tabela de Origens Declaradas (`sanity/sanity.infrastructure.json`)

| Origem (`origin`)                      | `allowCredentials` | Finalidade                                                                                                                                                                                                                    |
| :------------------------------------- | :----------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `http://localhost:3000`                |       `true`       | Desenvolvimento local do Next.js e Sanity Studio embarcado em `/studio`.                                                                                                                                                      |
| `http://localhost:3333`                |       `true`       | Desenvolvimento local do Sanity Studio standalone (configuração original preservada).                                                                                                                                         |
| `https://climb.xperiencehubs.com`      |       `true`       | Domínio oficial de produção do portal e acesso ao Studio em produção.                                                                                                                                                         |
| `https://xperience-climb-*.vercel.app` |       `true`       | **Preview Deployments da Vercel** para qualquer branch diferente da `main` (ex.: `feat/sanity-cms-migration`). Restrito ao prefixo do projeto `xperience-climb-*` em vez de `*.vercel.app` para reduzir superfície de ataque. |

> **Por que `https://xperience-climb-*.vercel.app` e não `https://*.vercel.app`?**
> O Sanity aceita curingas (`*`) em origens de CORS. Restringir ao prefixo `xperience-climb-*` libera todas as URLs de preview geradas pela Vercel para este repositório (`xperience-climb-git-<branch>-...vercel.app` e `xperience-climb-<hash>-...vercel.app`) sem autorizar projetos de terceiros hospedados na Vercel.

---

## 2. Datasets e Mapeamento de Ambientes (Vercel + Local)

```mermaid
flowchart LR
    Local["Local Dev (.env.local)"] -->|"NEXT_PUBLIC_SANITY_DATASET=staging"| Staging[("Sanity Dataset: staging")]
    Preview["Vercel Preview (Branches != main)"] -->|"NEXT_PUBLIC_SANITY_DATASET=staging"| Staging
    Prod["Vercel Production (Branch main)"] -->|"NEXT_PUBLIC_SANITY_DATASET=production"| Production[("Sanity Dataset: production")]
```

| Ambiente              | Branch Git         | Dataset Sanity |   `CMS_CONTENT_ENABLED`    | Observação                                            |
| :-------------------- | :----------------- | :------------- | :------------------------: | :---------------------------------------------------- |
| **Local**             | qualquer           | `staging`      |      `true` / `false`      | Usa `.env.local` (ignorado pelo Git)                  |
| **Vercel Preview**    | branches `!= main` | `staging`      |           `true`           | Valida alterações de schema e conteúdo antes do merge |
| **Vercel Production** | `main`             | `production`   | `false` → `true` (cutover) | Protegido por flag para rollback instantâneo          |

---

## 3. Política Zero-Token Estático (Segurança por Padrão)

Por decisão arquitetural de segurança, o projeto `XperienceClimb` (`43m62r6e`) opera com **zero tokens estáticos de API** no painel do Sanity:

| Operação                                                                        | Autenticação Usada                                                                |   Token Estático Necessário?    |
| :------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------- | :-----------------------------: |
| **Leitura de conteúdo publicado no Next.js** (local, Vercel Preview e Produção) | Dataset `public` (`NEXT_PUBLIC_SANITY_PROJECT_ID` + `NEXT_PUBLIC_SANITY_DATASET`) |             **Não**             |
| **Edição e publicação no Sanity Studio** (`/studio`)                            | Sessão OAuth interativa do editor no navegador (validada pelas origens CORS)      |             **Não**             |
| **CLI de IaC e Seed** (`npm run sanity:provision`, `npm run sanity:seed:*`)     | Sessão OAuth pessoal via `npx sanity login` (`~/.config/sanity/config.json`)      |             **Não**             |
| **Webhook de revalidação ISR** (`POST /api/revalidate/sanity`)                  | Segredo compartilhado `SANITY_WEBHOOK_SECRET` (apenas server-side na Vercel)      | Não é token de acesso ao Sanity |

> **Quando um token de API do Sanity seria necessário?**
> Apenas se, no futuro, decidirmos tornar um dataset **privado** (`aclMode: "private"`) ou habilitar **Draft Mode / Visual Editing server-side** (lendo rascunhos não publicados). Caso contrário, manter **0 tokens estáticos** elimina completamente o risco de vazamento ou rotação de chaves de banco.

---

## 4. Comandos "Tudo como Código" (Reconciliação Idempotente)

Todos os comandos abaixo são **idempotentes** e **não sobrescrevem nem apagam** recursos que já existam no projeto (`production`, `http://localhost:3333`, etc.):

```bash
# 1. Conferir o plano de infraestrutura (datasets + CORS) sem alterar nada
npm run sanity:provision:dry

# 2. Aplicar infraestrutura declarada em sanity/sanity.infrastructure.json
#    (requer `npx sanity login` ou SANITY_AUTH_TOKEN no ambiente)
npm run sanity:provision

# 3. Validar o snapshot canônico do site atual (31 docs + 34 assets) sem gravar
npm run sanity:seed:dry

# 4. Popular o dataset de staging (upload deduplicado por SHA-1 + createOrReplace)
npm run sanity:seed:staging

# 5. Popular produção pela primeira vez (usa createIfNotExists por segurança)
npm run sanity:seed:prod
```

---

## 5. Como Adicionar uma Nova Origem de CORS ou Dataset

1. Edite [`sanity/sanity.infrastructure.json`](../sanity/sanity.infrastructure.json).
2. Rode `npm run sanity:provision:dry` para revisar o diff.
3. Rode `npm run sanity:provision` para aplicar no projeto Sanity `43m62r6e`.
4. Abra PR com a alteração no manifesto — mantendo o Git como única fonte de verdade da configuração.
