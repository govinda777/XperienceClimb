#!/usr/bin/env node
/**
 * Sanity Infrastructure-as-Code (IaC) Provisioning CLI — Xperience Climb (ADR 0004)
 *
 * Reconcilia declarativamente o projeto Sanity a partir de `sanity/sanity.infrastructure.json`:
 * - Datasets (`production`, `staging`)
 * - CORS Origins (localhost, produção e wildcard de preview branches da Vercel)
 * - Webhooks de revalidação ISR (opcional via `--with-webhooks` quando `SANITY_WEBHOOK_SECRET` estiver definido)
 *
 * Uso:
 *   node scripts/sanity/provision-sanity.mjs --dry-run
 *   node scripts/sanity/provision-sanity.mjs
 *   node scripts/sanity/provision-sanity.mjs --with-webhooks
 *
 * Autenticação (em ordem de prioridade):
 *   1. Variável de ambiente `SANITY_AUTH_TOKEN` (ou `SANITY_MANAGEMENT_TOKEN`)
 *   2. Sessão CLI local em `~/.config/sanity/config.json` (criada via `npx sanity login`)
 */

import fs from 'fs';
import os from 'os';
import path from 'path';

const ROOT = process.cwd();
const INFRA_PATH = path.join(ROOT, 'sanity/sanity.infrastructure.json');
const API_BASE = 'https://api.sanity.io';

const args = new Set(process.argv.slice(2));
const DRY_RUN = args.has('--dry-run');
const WITH_WEBHOOKS = args.has('--with-webhooks');

function loadEnvLocal() {
  const envPath = path.join(ROOT, '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

function resolveSanityAuthToken() {
  if (process.env.SANITY_MANAGEMENT_TOKEN) return process.env.SANITY_MANAGEMENT_TOKEN;
  if (process.env.SANITY_AUTH_TOKEN) return process.env.SANITY_AUTH_TOKEN;

  const cliConfigPath = path.join(os.homedir(), '.config', 'sanity', 'config.json');
  if (fs.existsSync(cliConfigPath)) {
    try {
      const cfg = JSON.parse(fs.readFileSync(cliConfigPath, 'utf8'));
      if (typeof cfg.authToken === 'string' && cfg.authToken.trim().length > 0) {
        return cfg.authToken.trim();
      }
    } catch {
      // Ignore malformed config and fall through
    }
  }
  return null;
}

async function sanityApi(method, apiPath, token, body) {
  const res = await fetch(`${API_BASE}${apiPath}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (!res.ok) {
    const errMsg = typeof data === 'object' && data?.message ? data.message : text;
    throw new Error(`Sanity API ${method} ${apiPath} failed (${res.status}): ${errMsg}`);
  }

  return data;
}

async function reconcileDatasets(projectId, desiredDatasets, token) {
  console.log('\n📦 [1/3] Reconciliando Datasets...');
  const existing = await sanityApi('GET', `/v2021-06-07/projects/${projectId}/datasets`, token);
  const existingMap = new Map(existing.map(d => [d.name, d]));

  for (const ds of desiredDatasets) {
    const current = existingMap.get(ds.name);
    if (current) {
      console.log(`  ✓ Dataset "${ds.name}" já existe (aclMode=${current.aclMode})`);
      continue;
    }
    if (DRY_RUN) {
      console.log(`  [dry-run] Criaria dataset "${ds.name}" (aclMode=${ds.aclMode})`);
    } else {
      await sanityApi('PUT', `/v2021-06-07/projects/${projectId}/datasets/${ds.name}`, token, {
        aclMode: ds.aclMode,
      });
      console.log(`  + Dataset "${ds.name}" criado (aclMode=${ds.aclMode})`);
    }
  }
}

async function reconcileCorsOrigins(projectId, desiredOrigins, token) {
  console.log('\n🌐 [2/3] Reconciliando CORS Origins...');
  const existing = await sanityApi('GET', `/v2021-06-07/projects/${projectId}/cors`, token);
  const existingMap = new Map(existing.map(c => [c.origin, c]));

  for (const item of desiredOrigins) {
    const current = existingMap.get(item.origin);
    if (current) {
      console.log(
        `  ✓ CORS "${item.origin}" já existe (allowCredentials=${current.allowCredentials})`
      );
      continue;
    }
    if (DRY_RUN) {
      console.log(
        `  [dry-run] Adicionaria CORS "${item.origin}" (allowCredentials=${item.allowCredentials})`
      );
    } else {
      await sanityApi('POST', `/v2021-06-07/projects/${projectId}/cors`, token, {
        origin: item.origin,
        allowCredentials: item.allowCredentials,
      });
      console.log(
        `  + CORS "${item.origin}" adicionado (allowCredentials=${item.allowCredentials})`
      );
    }
  }
}

async function reconcileWebhooks(projectId, desiredWebhooks, token) {
  console.log('\n🔔 [3/3] Reconciliando Webhooks...');
  if (!WITH_WEBHOOKS) {
    console.log('  ↷ Pulado (passe --with-webhooks após subir /api/revalidate/sanity)');
    return;
  }

  const webhookSecret = process.env.SANITY_WEBHOOK_SECRET;
  if (!webhookSecret) {
    throw new Error('SANITY_WEBHOOK_SECRET é obrigatório ao usar --with-webhooks.');
  }

  const existing = await sanityApi('GET', `/v2021-10-04/hooks/projects/${projectId}`, token);
  const existingByName = new Map(existing.map(h => [h.name, h]));

  for (const hook of desiredWebhooks) {
    if (existingByName.has(hook.name)) {
      console.log(`  ✓ Webhook "${hook.name}" já existe (${hook.url})`);
      continue;
    }
    const payload = {
      type: 'document',
      name: hook.name,
      dataset: hook.dataset,
      url: hook.url,
      httpMethod: hook.httpMethod || 'POST',
      apiVersion: 'v2021-06-07',
      includeDrafts: false,
      rule: {
        on: hook.on,
        filter: hook.filter,
        projection: hook.projection,
      },
      headers: {
        Authorization: `Bearer ${webhookSecret}`,
      },
    };
    if (DRY_RUN) {
      console.log(`  [dry-run] Criaria webhook "${hook.name}" -> ${hook.url}`);
    } else {
      await sanityApi('POST', `/v2021-10-04/hooks/projects/${projectId}`, token, payload);
      console.log(`  + Webhook "${hook.name}" criado -> ${hook.url}`);
    }
  }
}

async function main() {
  loadEnvLocal();

  if (!fs.existsSync(INFRA_PATH)) {
    throw new Error(`Manifesto não encontrado: ${INFRA_PATH}`);
  }
  const infra = JSON.parse(fs.readFileSync(INFRA_PATH, 'utf8'));

  console.log(`🏔️  Sanity IaC Provisioning — ${infra.projectName} (${infra.projectId})`);
  console.log(`    Modo: ${DRY_RUN ? 'DRY-RUN (sem alterações)' : 'APPLY'}`);

  const token = resolveSanityAuthToken();
  if (!token) {
    console.error('\n❌ Nenhum token de gerenciamento do Sanity encontrado.');
    console.error(
      '   Autentique com `npx sanity login` ou defina `SANITY_AUTH_TOKEN` no ambiente.'
    );
    process.exit(1);
  }

  await reconcileDatasets(infra.projectId, infra.datasets, token);
  await reconcileCorsOrigins(infra.projectId, infra.corsOrigins, token);
  await reconcileWebhooks(infra.projectId, infra.webhooks || [], token);

  console.log('\n✅ Reconciliação Sanity IaC concluída com sucesso.');
}

main().catch(err => {
  console.error('\n❌ Erro no provisionamento Sanity IaC:', err.message);
  process.exit(1);
});
