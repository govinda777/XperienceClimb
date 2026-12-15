# ADR 0004: Migração do Conteúdo Editorial do Xperience Climb para o Sanity CMS com Snapshot/Seed Canônico

- **Status:** Proposto / Aprovado para Planejamento
- **Data:** 14 de Dezembro de 2026
- **Branch de Trabalho:** `feat/sanity-cms-migration` (a partir de `main`)
- **Decisores:** Produto (Marcos Ishino), Engenharia Frontend/Arquitetura e SEO/Growth
- **Contexto do Projeto:** Xperience Climb (`climb.xperiencehubs.com`)
- **Relacionado:**
  - [ADR 0001 — Estratégia SEO, Layout e Metadata](./0001-estrategia-seo-layout-metadata.md)
  - [ADR 0002 — Auditoria SEO Técnico e Conteúdo](./0002-auditoria-seo-tecnico-e-conteudo.md)
  - [ADR 0003 — Rotas Estáticas Multi-Destinos e Sitemap XML](./0003-rotas-estaticas-multi-destinos-sitemap.md)
  - [RFC — Integração com Sanity CMS](../rfc-sanity-cms-integration.md)
  - [Infraestrutura Sanity como Código (IaC) & Guia de CORS](../SANITY_INFRAESTRUTURA_CORS.md)

---

## 1. Contexto & Problema

Após a consolidação do redesign editorial outdoor e das rotas estáticas multi-destinos (`/destinos/pedra-bela` e `/destinos/fazenda-ipanema`), **100% do conteúdo do site ainda vive hardcoded no repositório TypeScript**, espalhado em cinco fontes distintas:

| Fonte Atual no Repositório                          | Conteúdo Armazenado                                                                                                                                                       | Problema Operacional                                                                                                                         |
| :-------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/themes/configs/pedra-bela.ts`                  | Textos editoriais completos (Hero, Sobre, Iniciantes, Calendário, Pacotes, Programação, Timeline, Galeria, Segurança, Comunidade, Localização, FAQ, Footer, SEO e paleta) | Qualquer ajuste de texto, data, foto ou badge "esgotado" exige commit, PR, CI e deploy                                                       |
| `src/themes/configs/fazenda-ipanema.ts`             | Mesma estrutura completa para o segundo destino                                                                                                                           | Duplicação de blocos institucionais compartilhados (FAQ, Footer, Comunidade, Pacotes Corporativo/Anual)                                      |
| `src/lib/constants.ts`                              | `CONTACT_INFO`, `NAVIGATION_ITEMS`, `PACKAGES` (`basico`, `intermediario`, `avancado`, `corporativo`, `anual`), `BASE_TRIP_DATE` / `AVAILABLE_DATES`, `NEXT_EVENTS`       | Alteração da data da próxima saída (`BASE_TRIP_DATE`) ou criação de novo pacote (ex.: _Curso Start Escalada em Rocha_) depende de engenharia |
| `src/lib/community-data.ts`                         | `PARTNERS`, `CERTIFIED_INSTRUCTORS`, `SAFETY_PROCEDURES`, `VISITED_LOCATIONS`                                                                                             | Dados de instrutores, parceiros e picos visitados duplicados entre `community-data.ts` e `communitySection` dos temas                        |
| `src/infrastructure/repositories/TourRepository.ts` | Tours em memória usados pelo `ThemeProvider` legado                                                                                                                       | Regra implícita no cliente para escolher tema ativo; acopla UI cliente à resolução de destino                                                |

### Por que precisamos de uma ADR agora (atualizando a RFC anterior)

A [RFC de Julho/2026](../rfc-sanity-cms-integration.md) definiu a visão inicial do Sanity, porém o código atual evoluiu significativamente:

1. O redesign editorial introduziu o contrato tipado completo em `src/themes/types.ts` (`HeroConfig`, `CalendarSectionConfig`, `PackagesSectionConfig` com `corporateCard` e `annualCard`, `ScheduleSectionConfig`, `TimelineSectionConfig`, `GallerySectionConfig`, `SafetySectionConfig`, `CommunitySectionConfig`, `LocationSectionConfig`, `FAQSectionConfig`, `FooterConfig`).
2. As rotas canônicas multi-destino já existem em português em `src/app/destinos/[slug]/page.tsx` (e não `/destinations/[slug]`).
3. Há necessidade explícita de **um arquivo canônico de snapshot/seed do conteúdo atual do site** para garantir migração reproduzível, idempotente, auditável e sem perda de dados ou regressão de SEO.

---

## 2. Princípios e Decisões Arquiteturais

|   #    | Decisão                                                                           | Motivação e Consequência                                                                                                                                                                                                                                                                                                                                                           |
| :----: | :-------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **D1** | **Sanity Content Lake como Fonte de Verdade Editorial**                           | Todo conteúdo público (destinos, calendário, pacotes editoriais, galeria, FAQ, comunidade, configurações globais e SEO) será gerenciado no Sanity Studio e publicado sem necessidade de deploy.                                                                                                                                                                                    |
| **D2** | **Arquivo Canônico de Seed (`sanity/seed/site-content.seed.ts`)**                 | O estado atual completo do site será materializado em um arquivo estruturado, tipado e versionado no Git, funcionando como **seed inicial idempotente** para popular os datasets `staging` e `production` do Sanity (incluindo upload deduplicado de assets em `public/images/**`).                                                                                                |
| **D3** | **Fronteira Server-Only (Zero GROQ no Client)**                                   | Toda leitura do Sanity ocorre exclusivamente em Server Components, Route Handlers e `generateMetadata`/`generateStaticParams`/`sitemap.ts` através da porta `IContentRepository` e do adaptador `SanityContentRepository`. Nenhum token ou cliente GROQ vai para o bundle do navegador.                                                                                            |
| **D4** | **Preservação do Contrato Visual (`ThemeConfig` DTO)**                            | O adaptador traduz documentos do Sanity para os DTOs de domínio/apresentação já consumidos pelas seções (`ThemeConfig`, `SiteSettingsDTO`, `PackageDTO`). Os componentes React visuais não conhecem schemas do Sanity.                                                                                                                                                             |
| **D5** | **Separação Estrita entre CMS e Domínio Transacional**                            | Regras de checkout, validação de data futura (`CreateOrder.ts`), preço autorizado e geração do pedido continuam no domínio transacional. Cada pacote no Sanity carrega um `commerceProductId` estável; dados pessoais/pedidos nunca entram no Sanity.                                                                                                                              |
| **D6** | **Rotas Canônicas em Português Preservadas (`/destinos/[slug]`)**                 | Mantemos 100% de compatibilidade com a [ADR 0003](./0003-rotas-estaticas-multi-destinos-sitemap.md) (`/`, `/destinos/pedra-bela`, `/destinos/fazenda-ipanema` e novos destinos dinâmicos) para zero perda de autoridade SEO.                                                                                                                                                       |
| **D7** | **ISR com Revalidação On-Demand por Tags + TTL de Segurança**                     | Leituras cacheadas no Next.js Data Cache com tags granulares (`site-settings`, `destination:{slug}`, `packages`, `community`, `sitemap`) invalidadas via webhook assinado `POST /api/revalidate/sanity`, com fallback TTL (`revalidate: 3600`).                                                                                                                                    |
| **D8** | **Sanity-as-Code (IaC) + Política Zero-Token Estático + Feature Flag de Cutover** | Datasets (`production` e `staging`), CORS (incluindo preview wildcard `https://xperience-climb-*.vercel.app`) e webhooks declarados em `sanity/sanity.infrastructure.json` e reconciliados por `scripts/sanity/provision-sanity.mjs`. Operação com **0 tokens estáticos** (datasets públicos + OAuth via Studio/`npx sanity login`). Cutover controlado por `CMS_CONTENT_ENABLED`. |

---

## 3. Opções Avaliadas para Estratégia de Migração e Seed

| Critério                                     | Opção A: Cadastro Manual no Sanity Studio                                  | Opção B (Escolhida): Arquivo Seed Canônico Versionado + Script Idempotente | Opção C: Migração Big-Bang Direto na API sem Snapshot |
| :------------------------------------------- | :------------------------------------------------------------------------- | :------------------------------------------------------------------------- | :---------------------------------------------------- |
| **Fidelidade ao Site Atual**                 | Baixa (alto risco de erro de digitação, imagens e metadados SEO faltantes) | **100% determinística (paridade validada por teste automatizado)**         | Média (difícil auditar diff antes de publicar)        |
| **Reprodutibilidade (`staging` vs `prod`)**  | Manual e demorada                                                          | **Um comando (`npm run sanity:seed -- --dataset=staging`)**                | Difícil repetir sem duplicar documentos/assets        |
| **Upload de Imagens (`public/images/**`)\*\* | Upload manual imagem por imagem                                            | **Automático com deduplicação por hash SHA-1**                             | Requer script ad-hoc                                  |
| **Rollback & Auditoria**                     | Sem baseline estruturado no Git                                            | **Baseline versionado no Git + `--dry-run` + rollback via flag**           | Alto risco em produção                                |

---

## 4. Arquitetura Alvo & Diagramas

### 4.1 Arquitetura End-to-End (Server Boundary + Clean Architecture)

```mermaid
flowchart TB
    subgraph Editorial["Camada Editorial (Sanity)"]
        Editor["Gestor / Editor (Marcos)"] --> Studio["Sanity Studio (/studio)"]
        Studio --> Lake[("Sanity Content Lake (staging / production)")]
        Studio --> CDN["Sanity Image CDN (cdn.sanity.io)"]
    end

    subgraph SeedLayer["Camada de Seed & Snapshot (Git)"]
        Legacy["Fontes Atuais (pedra-bela.ts, fazenda-ipanema.ts, constants.ts, community-data.ts)"] --> Extractor["Extrator & Validador Zod"]
        Extractor --> SeedFile["sanity/seed/site-content.seed.ts (Snapshot Canônico)"]
        SeedFile --> SeedScript["sanity/seed/seed-sanity.ts (Idempotente + Upload SHA-1)"]
        SeedScript -->|"createOrReplace + Assets"| Lake
    end

    subgraph NextServer["Next.js 15 App Router (Server-Only)"]
        Webhook["POST /api/revalidate/sanity (HMAC / Bearer)"] -->|"revalidateTag()"| DataCache["Next.js Data Cache (Tags + TTL 3600s)"]
        Lake -->|"Webhook on Publish"| Webhook

        Pages["Server Pages (/, /destinos/[slug], /sitemap.xml)"] --> ContentPort["Port: IContentRepository"]
        ContentPort --> SanityAdapter["Adapter: SanityContentRepository"]
        SanityAdapter --> DataCache
        DataCache -->|"GROQ Published Only"| Lake
        SanityAdapter --> Mapper["Content Mappers (Sanity -> ThemeConfig DTO)"]
        SanityAdapter -.->|"Fallback (se CMS_CONTENT_ENABLED=false)"| SeedFile
    end

    subgraph ClientAndDomain["Frontend & Domínio Transacional"]
        Pages -->|"Props Serializadas (SSR/SSG)"| ThemeProvider["ThemeProvider (Client State Only)"]
        ThemeProvider --> Sections["13 Seções Editoriais + StructuredData JSON-LD"]
        Sections --> Checkout["CheckoutForm -> CreateOrder UseCase (Domínio Transacional)"]
        Lake -.->|"Nunca gerencia pedidos ou dados pessoais"| Checkout
    end
```

---

### 4.2 Modelo de Dados (Entity-Relationship Diagram — Sanity Schemas)

```mermaid
erDiagram
    SITE_SETTINGS ||--|| DESTINATION : "activeDestination"
    SITE_SETTINGS ||--o{ PACKAGE : "featuredPackages"
    SITE_SETTINGS ||--o{ CALENDAR_EVENT : "upcomingEvents"
    SITE_SETTINGS ||--o{ INSTRUCTOR : "communityInstructors"
    SITE_SETTINGS ||--o{ PARTNER : "communityPartners"
    SITE_SETTINGS ||--o{ SAFETY_PROCEDURE : "globalSafetyProcedures"
    SITE_SETTINGS ||--o{ VISITED_LOCATION : "visitedLocations"

    DESTINATION ||--o{ FAQ_ITEM : "faqItems"
    DESTINATION }o--o{ INSTRUCTOR : "localInstructors"
    DESTINATION }o--o{ PARTNER : "localPartners"
    PACKAGE }o--o| DESTINATION : "singleTripDestination"
    PACKAGE }o--o{ DESTINATION : "annualScheduleDestinations"
    CALENDAR_EVENT }o--o| DESTINATION : "destinationRef"

    SITE_SETTINGS {
        string _id "siteSettings (Singleton)"
        string brandName
        string tagline
        string activeDestinationRef
        date baseTripDate "YYYY-MM-DD (fonte de verdade da próxima data)"
        boolean isBaseTripSoldOut "controla faixa ESGOTADO"
        object contactInfo "phone, email, instagram"
        object navigation "navLinks e CTA"
        object footer "brand, links, legal"
        object floatingCta "tag, title, href"
    }

    DESTINATION {
        string _id "destination-{slug}"
        string slug "pedra-bela | fazenda-ipanema"
        string name
        boolean isPublished
        object visualTheme "cores HEX validadas"
        object heroSection "badge, titleLines, ctas, photo, quote"
        object destinationSection "cards editoriais do local"
        object beginnerSection "polaroid e benefitCards"
        object scheduleSection "horários, checklist, cards suporte"
        object timelineSection "eventos do dia"
        object gallerySection "categorias, imagens e vídeos"
        object safetySection "equipamentos e protocolos"
        object locationSection "pontos de encontro, mapa, rotas"
        object seo "title, description, keywords, ogImage"
    }

    PACKAGE {
        string _id "package-{slug}"
        string slug "basico | intermediario | avancado | corporativo | anual | curso-start"
        string commerceProductId "vínculo com domínio transacional"
        string kind "singleTrip | course | corporate | annual"
        string name
        string prefix
        string badge
        number priceInCents
        number originalPriceInCents
        boolean isQuotation
        boolean disabled
        string duration
        string level
        array features
        array bonus
        number displayOrder
    }

    CALENDAR_EVENT {
        string _id "event-{slug}"
        date eventDate
        string dayLabel
        string monthYearLabel
        string status "confirmado | esgotado | em-breve | secreto"
        string ribbon "ex: ESGOTADO"
        string title
        string locationLabel
        string spotsText
        boolean isSecret
    }

    INSTRUCTOR {
        string _id "instructor-{slug}"
        string name
        image photo
        string bio
        number yearsActive
        array specialties
        array certifications
        string publicWhatsapp
        string instagram
    }

    PARTNER {
        string _id "partner-{slug}"
        string name
        image logo
        string category
        string website
        boolean isActive
    }

    SAFETY_PROCEDURE {
        string _id "safety-{slug}"
        string title
        string priority
        array steps
        array warnings
    }

    VISITED_LOCATION {
        string _id "visited-{slug}"
        string name
        string cityState
        string accessDifficulty
        string description
        image coverImage
    }

    FAQ_ITEM {
        string _id "faq-{slug}"
        string question
        text answer
        boolean isOpenByDefault
        number order
    }
```

---

### 4.3 Arquitetura do Snapshot / Seed Canônico do Site Atual

Este é um pilar obrigatório da migração: antes de escrever qualquer leitura de produção no Sanity, vamos gerar um **arquivo canônico que representa fielmente o conteúdo do site hoje** e um **executor de seed idempotente**.

```mermaid
flowchart LR
    subgraph CurrentCode["Estado Atual do Site (Git)"]
        PB["pedra-bela.ts"]
        FI["fazenda-ipanema.ts"]
        CT["constants.ts"]
        CD["community-data.ts"]
        IMG["public/images/** + public/assets/**"]
    end

    subgraph CanonicalSeed["Snapshot / Seed Versionado"]
        Builder["scripts/sanity/build-seed-snapshot.ts"]
        SeedFile["sanity/seed/site-content.seed.ts (Conteúdo Atual Completo)"]
        Manifest["sanity/seed/assets-manifest.json (Mapeamento localPath -> sha1 -> assetId)"]
        ZodSchema["sanity/seed/seed.schema.ts (Validação Zod Estreita)"]
    end

    subgraph Seeder["Pipeline de Importação Idempotente"]
        DryRun["Modo --dry-run (Relatório de Diff sem escrita)"]
        AssetUploader["Upload de Imagens Deduplicado (SHA-1)"]
        TxBatch["Transação Sanity (createOrReplace por _id determinístico)"]
    end

    subgraph Targets["Datasets Sanity"]
        Staging[("Dataset: staging")]
        Prod[("Dataset: production")]
    end

    PB --> Builder
    FI --> Builder
    CT --> Builder
    CD --> Builder
    IMG --> Builder
    Builder --> SeedFile
    Builder --> Manifest
    SeedFile --> ZodSchema
    ZodSchema --> DryRun
    ZodSchema --> AssetUploader
    Manifest --> AssetUploader
    AssetUploader --> TxBatch
    TxBatch --> Staging
    Staging -->|"Paridade 100% + Smoke E2E"| Prod
```

#### Estrutura de Arquivos Planejada para o Seed

```text
sanity/
├── sanity.config.ts                 # Configuração do Sanity Studio (workspaces staging/production)
├── env.ts                           # Leitura tipada de PROJECT_ID, DATASET e API_VERSION
├── schemaTypes/
│   ├── index.ts                     # Registro central de todos os schemas
│   ├── singletons/
│   │   └── siteSettings.ts          # Singleton global (destino ativo, data base, navegação, footer, contato)
│   ├── documents/
│   │   ├── destination.ts           # Destino completo (visual, hero, about, beginner, schedule, timeline, gallery, safety, location, seo)
│   │   ├── package.ts               # Pacotes (Agarrão, Crux, Alma Vertical, Corporativo, Anual, Curso Start...)
│   │   ├── calendarEvent.ts         # Eventos do calendário (com suporte nativo a ribbon "ESGOTADO")
│   │   ├── instructor.ts            # Instrutores certificados
│   │   ├── partner.ts               # Parceiros
│   │   ├── safetyProcedure.ts       # Procedimentos de segurança
│   │   ├── visitedLocation.ts       # Locais visitados
│   │   └── faqItem.ts               # Perguntas frequentes (também alimenta JSON-LD FAQPage)
│   └── objects/
│       ├── visualTheme.ts           # Paleta HEX validada por regex
│       ├── seoMetadata.ts           # Title, description, keywords, ogImage, noIndex
│       ├── ctaLink.ts               # Label + href validado (allowlist interna/https/whatsapp)
│       └── galleryMedia.ts          # Imagem com alt obrigatório + hotspot + categoria/tag
└── seed/
    ├── seed.schema.ts               # Contratos Zod para validar 100% do snapshot antes de enviar ao Sanity
    ├── site-content.seed.ts         # ARQUIVO CANÔNICO: representa todo o conteúdo atual do site hoje
    ├── assets-manifest.json         # Mapa determinístico de imagens locais (public/images/**) -> assetRef
    └── seed-sanity.ts               # CLI idempotente (--dataset, --dry-run, --only, --force-assets)
```

#### Garantias Obrigatórias do Script de Seed (`seed-sanity.ts`)

1. **IDs Determinísticos:** todo documento usa `_id` semântico estável (ex.: `siteSettings`, `destination-pedra-bela`, `destination-fazenda-ipanema`, `package-basico`, `instructor-celso-ossamu`). Rodar o seed 1x ou 10x produz **exatamente o mesmo estado** (sem duplicações).
2. **Upload Deduplicado de Assets:** cada imagem em `public/images/themes/**` e `public/images/partners/**` tem seu SHA-1 calculado; se já existir um `sanity.imageAsset` com o mesmo `sha1hash` no dataset, o script reutiliza o `_id` existente em vez de re-enviar o binário.
3. **Proteção de Produção:** `--dataset=production` exige confirmação explícita (`--confirm-production`) e nunca sobrescreve documentos editados manualmente no Studio sem flag `--overwrite-published` (por padrão usa `createIfNotExists` em produção e `createOrReplace` em `staging`).
4. **Contrato de Baseline:** o arquivo `sanity/seed/site-content.seed.ts` serve também como **fixture oficial dos testes unitários de paridade** e como fallback temporário durante o rollout controlado.

---

### 4.4 Fluxo de Publicação e Revalidação On-Demand (ISR)

```mermaid
sequenceDiagram
    autonumber
    participant Editor as Editor (Marcos)
    participant Studio as Sanity Studio
    participant Lake as Sanity Content Lake
    participant Hook as POST /api/revalidate/sanity
    participant Cache as Next.js Data Cache
    participant Visitor as Visitante / Googlebot

    Editor->>Studio: Publica alteração (ex: faixa ESGOTADO ou novo pacote)
    Studio->>Lake: Commit da mutação publicada
    Lake->>Hook: POST Webhook assinado (payload mínimo: _type, _id, slug)
    Hook->>Hook: Valida assinatura/segredo + allowlist de _type
    alt Assinatura inválida ou tipo não permitido
        Hook-->>Lake: HTTP 401 / 400 (log estruturado sem vazar segredo)
    else Evento válido
        Hook->>Cache: revalidateTag("site-settings" | "destination:{slug}" | "packages" | "sitemap")
        Cache-->>Hook: Tags invalidadas
        Hook-->>Lake: HTTP 204 No Content
    end
    Visitor->>Cache: GET / ou /destinos/pedra-bela
    Cache->>Lake: GROQ publicado (apenas documentos fora de drafts.**)
    Lake-->>Cache: JSON projetado + URLs cdn.sanity.io
    Cache-->>Visitor: HTML SSR/ISR atualizado (< 60s ponta a ponta)
```

---

### 4.5 Máquina de Estados: Rollout, Fallback e Reversão

```mermaid
stateDiagram-v2
    [*] --> StaticBaseline: Estado atual (arquivos TS em src/)
    StaticBaseline --> SeededStaging: Seed canônico executado em staging
    SeededStaging --> ShadowReadParity: Leitura paralela (Sanity vs Estático) com diff = 0
    ShadowReadParity --> SanityWithFallback: CMS_CONTENT_ENABLED=true em produção
    SanityWithFallback --> StaticBaseline: Rollback imediato (CMS_CONTENT_ENABLED=false)
    SanityWithFallback --> SanityAuthoritative: 14 dias sem incidentes + métricas verdes
    SanityAuthoritative --> OperationalFallback: Indisponibilidade extrema do Sanity após remoção do legado
    OperationalFallback --> SanityAuthoritative: Sanity recuperado + cache revalidado
```

---

## 5. Plano de Execução e Checklist de Tarefas (TO-DO)

> **Ordem estrita de execução:** cada fase só avança quando todos os critérios de validação da fase anterior estiverem verdes (`type-check`, `lint`, Jest, `next build` e Playwright E2E).

### Fase 0 — Fundação & Provisionamento Sanity (IaC & Zero-Token)

- [x] Validar projeto existente `XperienceClimb` (`43m62r6e`) no Sanity Cloud com os dois datasets públicos: `staging` e `production`.
- [x] Declarar infraestrutura como código em `sanity/sanity.infrastructure.json` (datasets, CORS incluindo `https://xperience-climb-*.vercel.app` para Preview Deployments da Vercel, política zero-token e webhooks) + CLI `scripts/sanity/provision-sanity.mjs`.
- [x] Documentar regras de CORS, ambientes e política zero-token em [SANITY_INFRAESTRUTURA_CORS.md](../SANITY_INFRAESTRUTURA_CORS.md).
- [x] Configurar variáveis públicas no `.env.local` (`NEXT_PUBLIC_SANITY_PROJECT_ID=43m62r6e`, `NEXT_PUBLIC_SANITY_DATASET=staging`, `NEXT_PUBLIC_SANITY_API_VERSION=2026-12-01` — zero tokens estáticos).
- [ ] Configurar variáveis públicas na Vercel (Preview → `staging`, Production → `production`) e `SANITY_WEBHOOK_SECRET` na Fase 4.
- [x] Instalar dependências mínimas (`sanity`, `next-sanity`, `@sanity/image-url`, `@sanity/vision`) e validar compatibilidade com Next.js `15.0.7` e React `18`.
- [x] Adicionar `cdn.sanity.io` em `images.remotePatterns` no `next.config.js`.

### Fase 1 — Schemas do Sanity & Studio

- [x] Criar `sanity/env.ts` e `sanity/sanity.config.ts` com estrutura customizada (Singleton `siteSettings` fixo no topo do menu, coleções organizadas em grupos em português na UI do Studio).
- [x] Implementar objetos reutilizáveis em `sanity/schemaTypes/objects/` (`visualTheme`, `ctaLink`, `seoMetadata`).
- [x] Implementar documentos em `sanity/schemaTypes/documents/`:
  - [x] `destination` (cobrindo 100% dos campos editoriais de `ThemeConfig` em `src/themes/types.ts`).
  - [x] `package` (suportando `singleTrip`, `course`, `corporate`, `annual` + `commerceProductId` obrigatório).
  - [x] `calendarEvent` (com suporte nativo a status e faixa/ribbon como `"ESGOTADO"`).
  - [x] `instructor`, `partner`, `safetyProcedure`, `visitedLocation`, `faqItem`.
- [x] Implementar singleton `siteSettings` (`activeDestination`, `baseTripDate`, `isBaseTripSoldOut`, `navigationItems`, `contactInfo`, `defaultSeo`).
- [x] Configurar rota do Studio em `src/app/studio/[[...tool]]/page.tsx` com `robots: { index: false, follow: false }` e adicionar `/studio/` no `robots.ts` como `disallow`.
- [x] Validar validações de schema (slug único, HEX válido, `alt` obrigatório em imagens, `commerceProductId` obrigatório em pacotes).

### Fase 2 — Arquivo Snapshot / Seed Canônico do Site Atual

- [x] Criar `sanity/seed/seed.schema.ts` com contratos tipados e validador de integridade cobrindo todas as entidades do snapshot.
- [x] Criar `sanity/seed/site-content.seed.ts` contendo **100% do conteúdo atual do site hoje** (31 documentos), consolidado de:
  - [x] `src/themes/configs/pedra-bela.ts` (destino `pedra-bela` + FAQs + galeria + timeline + segurança + localização + SEO)
  - [x] `src/themes/configs/fazenda-ipanema.ts` (destino `fazenda-ipanema` + galeria + timeline + localização + SEO)
  - [x] `src/lib/constants.ts` (contatos, navegação, `BASE_TRIP_DATE`, `NEXT_EVENTS`, pacotes `basico`, `intermediario`, `avancado`, `corporativo`, `anual`)
  - [x] `src/lib/community-data.ts` (parceiros, instrutor Celso Ossamu, procedimentos de segurança, locais visitados)
- [x] Gerar `sanity/seed/assets-manifest.json` com SHA-1 real dos 34 assets (imagens, SVGs e vídeos) e suíte Jest de paridade (`sanity/seed/__tests__/site-content.seed.test.ts`).
- [x] Implementar `scripts/sanity/seed-sanity.mjs` com:
  - [x] Validação pré-execução (`validateSeedSnapshot`, falha rápida se qualquer campo obrigatório faltar).
  - [x] Upload automático e deduplicado (SHA-1) de todas as imagens locais usadas (`public/images/**`) consumindo `assets-manifest.json`.
  - [x] Suporte às flags `--dataset=staging|production`, `--dry-run`, `--only=<tipo>`, `--confirm-production`.
- [x] Adicionar scripts no `package.json`:
  - `sanity:provision:dry` / `sanity:provision`
  - `sanity:seed:dry` (`node scripts/sanity/seed-sanity.mjs --dataset=staging --dry-run`)
  - `sanity:seed:staging` (`node scripts/sanity/seed-sanity.mjs --dataset=staging`)
  - `sanity:seed:prod` (`node scripts/sanity/seed-sanity.mjs --dataset=production --confirm-production`)
- [x] Executar seed em `staging` (via sessão OAuth `npx sanity login`, transactionId `qC5poibVLO6FDSrlpZZEbA` — 31 docs + 31 assets únicos).

### Fase 3 — Camada de Infraestrutura, Mappers & Cache (Clean Architecture)

- [x] Definir porta de leitura no domínio em `src/core/repositories/IContentRepository.ts` (`getActiveSite`, `getDestinationBySlug`, `listDestinations`, `listAllThemes`, `listPackages`, `getCommunityData`).
- [x] Implementar cliente server-only `src/infrastructure/sanity/client.ts` (com guard runtime `typeof window !== 'undefined'`, zero tokens estáticos) e queries GROQ explícitas em `src/infrastructure/sanity/queries.ts` (filtrando sempre `!(_id in path("drafts.**"))`).
- [x] Implementar mappers puros em `src/infrastructure/sanity/mappers/contentMapper.ts` convertendo documentos GROQ → `ThemeConfig`, `PackageType[]`, `CommunityData`.
- [x] Implementar `src/infrastructure/repositories/SanityContentRepository.ts` com `unstable_cache` (tags `site-settings`, `destinations`, `destination:{slug}`, `packages`, `community`, `sitemap`, `revalidate: 3600`) e fallback seguro para `SITE_CONTENT_SEED`.
- [x] Criar testes unitários Jest em `src/infrastructure/repositories/__tests__/SanityContentRepository.test.ts` cobrindo:
  - [x] **Teste de paridade 1:1:** saída do mapper sobre `site-content.seed.ts` equivale aos dados atuais de `pedraBellaTheme`, `fazendaIpanemaTheme`, `PACKAGES` e `COMMUNITY_DATA`.
  - [x] Tratamento de campos opcionais ausentes, referências quebradas/drafts, paleta HEX inválida e falha de rede (fallback seguro).

### Fase 4 — Integração no App Router, SEO & Webhook de Revalidação

- [x] Refatorar `src/app/layout.tsx`, `src/app/page.tsx` e `src/app/destinos/[slug]/page.tsx` para buscar dados no servidor via `SanityContentRepository` e injetar `initialTheme` + `availableThemes` no `ThemeProvider` (ISR `revalidate = 3600`).
- [x] Atualizar `generateMetadata`, `generateStaticParams` e `src/app/sitemap.ts` para consumir os dados vindos do repositório (mantendo contratos de `seo-contracts.test.tsx` e `seo-graph.spec.ts` 100% verdes).
- [x] Atualizar `src/app/api/packages/route.ts` para ler a vitrine de pacotes via `SanityContentRepository` preservando a validação transacional por `commerceProductId` no `CreateOrder`.
- [x] Implementar `src/app/api/revalidate/sanity/route.ts` (`POST` autenticado com `SANITY_WEBHOOK_SECRET`, validação de payload por allowlist de `_type`, chamada a `revalidateTag`/`revalidatePath` e resposta `204`/`400`/`401`).
- [x] Criar testes unitários do webhook em `src/app/api/revalidate/sanity/__tests__/route.test.ts` (`401` segredo inválido, `400` payload inválido, `204` tags corretas invalidadas).

### Fase 5 — Validação, Shadow Read & Cutover Controlado

- [ ] Habilitar `CMS_CONTENT_ENABLED=true` no ambiente Preview/Staging da Vercel e configurar o webhook no Sanity apontando para staging.
- [ ] Rodar teste de paridade visual e funcional entre `main` (estático) e Preview (Sanity):
  - [ ] Home (`/`)
  - [ ] `/destinos/pedra-bela` e `/destinos/fazenda-ipanema`
  - [ ] `/sitemap.xml`, `/robots.txt` e JSON-LD (`StructuredData`)
  - [ ] Fluxo completo de Carrinho + Checkout WhatsApp
- [ ] Rodar `npm run pipeline` completa (`type-check`, `lint`, `test:unit`, `build`, `test:e2e`) com `CMS_CONTENT_ENABLED=true` e `false`.
- [ ] Executar teste E2E de edição real em staging: editar título/faixa no Studio → publicar → verificar atualização no site sem novo deploy em `< 60s`.
- [ ] Rodar `npm run sanity:seed:prod` no dataset `production`, configurar webhook de produção e ativar `CMS_CONTENT_ENABLED=true` na Vercel.

### Fase 6 — Estabilização & Limpeza de Legado (Pós-Cutover)

- [ ] Monitorar logs, erros de fallback, tempos de cache e indexação no Google Search Console por 14 dias.
- [ ] Documentar manual operacional para o Marcos em `docs/GUIA_EDITORIAL_SANITY.md` (como trocar destino ativo, ativar faixa "ESGOTADO", criar novo pacote, atualizar fotos e reverter uma publicação).
- [ ] Remover `TourRepository` em memória como fonte de temas e limpar duplicações antigas em `src/themes/configs/*` e `src/lib/community-data.ts` (mantendo apenas o snapshot versionado em `sanity/seed/` para referência/testes).

---

## 6. Riscos, Mitigações e Pontos de Atenção

| Risco                                                                   | Impacto | Mitigação                                                                                                                                                                                                                               |
| :---------------------------------------------------------------------- | :------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Desincronização de preço entre Sanity e Checkout**                    | Alto    | O Sanity é vitrine editorial; `package.commerceProductId` vincula o item à tabela transacional e `CreateOrder` valida preço e data futura independentemente do cliente.                                                                 |
| **Alteração acidental do `activeDestination` ou `baseTripDate`**        | Alto    | Confirmação explícita no Studio + histórico de revisões do Sanity + validação de data futura ativa em `CreateOrder.ts`.                                                                                                                 |
| **Regressão de SEO (canonical, JSON-LD, sitemap ou imagens)**           | Alto    | Suites existentes (`seo-contracts.test.tsx`, `seo-graph.spec.ts`, `destinations-images.spec.ts`) permanecem bloqueantes no CI e pre-push.                                                                                               |
| **Vazamento de `SANITY_API_READ_TOKEN` ou `SANITY_API_WRITE_TOKEN`**    | Crítico | `import 'server-only'` no client Sanity; `WRITE_TOKEN` restrito ao script CLI local de seed (nunca configurado na Vercel); checagem GitGuardian ativa no CI.                                                                            |
| **Quebra de build no CI quando Sanity estiver inacessível**             | Médio   | No `next build`, se `CMS_CONTENT_ENABLED=false` (ou sem credenciais em PRs externos), o repositório utiliza automaticamente o snapshot `site-content.seed.ts` como fallback determinístico.                                             |
| **Conflito de dependências (`sanity` v3/v4 vs React 18 / Next 15.0.7)** | Médio   | Validar instalação na Fase 0 em branch isolada; se o Studio embarcado conflitar com React 18, isolar o Studio em workspace/pasta dedicada (`/studio` separado com próprio `package.json`) mantendo `next-sanity` enxuto no app Next.js. |

---

## 7. Critérios de Aceite da Entrega

- [ ] **Branch & Governança:** Trabalho estruturado a partir da `main` em `feat/sanity-cms-migration` com ADR aprovada antes do código de produção.
- [ ] **Seed Canônico:** `sanity/seed/site-content.seed.ts` representa 100% do site atual (Pedra Bela, Fazenda Ipanema, Pacotes, Comunidade, FAQ, Navegação, Footer e imagens) e roda de forma idempotente em `staging` e `production`.
- [ ] **Autonomia Editorial:** O gestor consegue alterar textos, fotos, datas, faixa `"ESGOTADO"`, criar novos pacotes (ex.: _Curso Start Escalada em Rocha_) e trocar o destino ativo pelo Sanity Studio sem alterar código ou disparar deploy.
- [ ] **Performance & Revalidação:** Publicações refletem no portal em menos de 60 segundos via `POST /api/revalidate/sanity`, preservando Core Web Vitals e otimização via `next/image`.
- [ ] **Qualidade & Não Regressão:** `npm run type-check`, `npm run lint`, Jest (unit + paridade), `npm run build` e Playwright E2E passam 100% no CI (`ubuntu-24.04`).
