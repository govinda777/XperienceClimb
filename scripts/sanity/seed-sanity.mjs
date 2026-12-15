#!/usr/bin/env node
/**
 * Sanity Idempotent Seed CLI — Xperience Climb (ADR 0004)
 *
 * Popula um dataset do Sanity (`staging` ou `production`) a partir do snapshot
 * canônico `sanity/seed/site-content.seed.ts` + `sanity/seed/assets-manifest.json`.
 *
 * Garantias:
 * - Validação estrutural prévia (`validateSeedSnapshot`) antes de qualquer escrita
 * - IDs determinísticos (idempotente: rodar 1x ou 10x produz o mesmo estado)
 * - Upload deduplicado de imagens/vídeos por SHA-1 no Sanity Asset Pipeline
 * - Trava de segurança em `production`: exige `--confirm-production` e usa
 *   `createIfNotExists` por padrão (passe `--overwrite-published` para sobrescrever)
 *
 * Uso:
 *   node scripts/sanity/seed-sanity.mjs --dataset=staging --dry-run
 *   node scripts/sanity/seed-sanity.mjs --dataset=staging
 *   node scripts/sanity/seed-sanity.mjs --dataset=production --confirm-production
 */

import fs from 'fs';
import os from 'os';
import path from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const ROOT = process.cwd();
const INFRA_PATH = path.join(ROOT, 'sanity/sanity.infrastructure.json');
const MANIFEST_PATH = path.join(ROOT, 'sanity/seed/assets-manifest.json');

function parseArgs(argv) {
  const opts = {
    dataset: 'staging',
    dryRun: false,
    confirmProduction: false,
    overwritePublished: false,
    skipAssets: false,
    only: null,
  };

  for (const arg of argv) {
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--confirm-production') opts.confirmProduction = true;
    else if (arg === '--overwrite-published') opts.overwritePublished = true;
    else if (arg === '--skip-assets') opts.skipAssets = true;
    else if (arg.startsWith('--dataset=')) opts.dataset = arg.slice('--dataset='.length);
    else if (arg.startsWith('--only=')) {
      opts.only = new Set(
        arg
          .slice('--only='.length)
          .split(',')
          .map(s => s.trim())
          .filter(Boolean)
      );
    }
  }
  return opts;
}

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

function resolveWriteToken() {
  if (process.env.SANITY_API_WRITE_TOKEN) return process.env.SANITY_API_WRITE_TOKEN;
  if (process.env.SANITY_AUTH_TOKEN) return process.env.SANITY_AUTH_TOKEN;

  const cliConfigPath = path.join(os.homedir(), '.config', 'sanity', 'config.json');
  if (fs.existsSync(cliConfigPath)) {
    try {
      const cfg = JSON.parse(fs.readFileSync(cliConfigPath, 'utf8'));
      if (typeof cfg.authToken === 'string' && cfg.authToken.trim().length > 0) {
        return cfg.authToken.trim();
      }
    } catch {
      // Ignore malformed config
    }
  }
  return null;
}

function loadTypeScriptSeedModules() {
  const Module = require('module');
  const ts = require('typescript');

  const origResolve = Module._resolveFilename;
  Module._resolveFilename = function (request, parent, isMain, options) {
    let mapped = request;
    if (mapped.startsWith('@/')) {
      mapped = path.join(ROOT, 'src', mapped.slice(2));
    }
    const candidates = [mapped, `${mapped}.ts`, `${mapped}.tsx`, path.join(mapped, 'index.ts')];
    for (const cand of candidates) {
      if (fs.existsSync(cand) && fs.statSync(cand).isFile()) {
        return cand;
      }
    }
    return origResolve.call(this, mapped, parent, isMain, options);
  };

  require.extensions['.ts'] = function (mod, filename) {
    const source = fs.readFileSync(filename, 'utf8');
    const { outputText } = ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
        esModuleInterop: true,
      },
      fileName: filename,
    });
    mod._compile(outputText, filename);
  };

  const { SITE_CONTENT_SEED } = require(path.join(ROOT, 'sanity/seed/site-content.seed.ts'));
  const { getAllSeedDocuments, validateSeedSnapshot } = require(
    path.join(ROOT, 'sanity/seed/seed.schema.ts')
  );
  return { SITE_CONTENT_SEED, getAllSeedDocuments, validateSeedSnapshot };
}

async function fetchExistingAssetsBySha1(projectId, apiVersion, dataset, token, hashes) {
  const query = encodeURIComponent(
    `*[_type in ["sanity.imageAsset", "sanity.fileAsset"] && sha1hash in $hashes]{_id, sha1hash, url}`
  );
  const param = encodeURIComponent(JSON.stringify(hashes));
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${query}&$hashes=${param}`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    throw new Error(`Falha ao consultar assets existentes (${res.status}): ${await res.text()}`);
  }
  const json = await res.json();
  const bySha1 = new Map();
  for (const item of json.result || []) {
    bySha1.set(item.sha1hash, item);
  }
  return bySha1;
}

async function uploadAssetsDeduplicated(projectId, apiVersion, dataset, token, manifest, dryRun) {
  console.log(`\n🖼️  [Assets] Verificando ${manifest.assets.length} assets locais (SHA-1)...`);
  const uniqueBySha1 = new Map();
  for (const entry of manifest.assets) {
    if (!uniqueBySha1.has(entry.sha1)) {
      uniqueBySha1.set(entry.sha1, entry);
    }
  }
  console.log(
    `    Arquivos únicos por SHA-1: ${uniqueBySha1.size} (${manifest.assets.length - uniqueBySha1.size} duplicatas locais economizadas)`
  );

  if (dryRun) {
    return new Map();
  }

  const existingBySha1 = await fetchExistingAssetsBySha1(projectId, apiVersion, dataset, token, [
    ...uniqueBySha1.keys(),
  ]);

  let reused = 0;
  let uploaded = 0;

  for (const [sha1, entry] of uniqueBySha1.entries()) {
    if (existingBySha1.has(sha1)) {
      reused++;
      continue;
    }

    const diskPath = path.join(ROOT, 'public', entry.localPath);
    if (!fs.existsSync(diskPath)) {
      throw new Error(`Asset ausente no disco: ${diskPath}`);
    }

    const buffer = fs.readFileSync(diskPath);
    const endpointKind = entry.kind === 'file' ? 'files' : 'images';
    const filename = encodeURIComponent(path.basename(entry.localPath));
    const uploadUrl = `https://${projectId}.api.sanity.io/v${apiVersion}/assets/${endpointKind}/${dataset}?filename=${filename}`;

    const res = await fetch(uploadUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': entry.mimeType,
      },
      body: buffer,
    });

    if (!res.ok) {
      throw new Error(`Erro no upload de ${entry.localPath} (${res.status}): ${await res.text()}`);
    }
    const uploadedDoc = (await res.json()).document;
    existingBySha1.set(sha1, uploadedDoc);
    uploaded++;
    console.log(`    + Uploaded ${entry.localPath} -> ${uploadedDoc._id}`);
  }

  console.log(`    ✓ Assets prontos: ${reused} reutilizados (SHA-1), ${uploaded} novos uploads.`);
  return existingBySha1;
}

async function mutateDocuments(projectId, apiVersion, dataset, token, documents, mutationOp) {
  const mutations = documents.map(doc => ({ [mutationOp]: doc }));
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/mutate/${dataset}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ mutations }),
  });

  if (!res.ok) {
    throw new Error(`Erro na transação de mutação (${res.status}): ${await res.text()}`);
  }

  return res.json();
}

async function main() {
  loadEnvLocal();
  const opts = parseArgs(process.argv.slice(2));

  if (opts.dataset === 'production' && !opts.dryRun && !opts.confirmProduction) {
    console.error(
      '❌ Segurança: para executar seed em `production`, passe `--confirm-production`.'
    );
    process.exit(1);
  }

  const infra = JSON.parse(fs.readFileSync(INFRA_PATH, 'utf8'));
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || infra.projectId;
  const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || infra.apiVersion || '2026-12-01';

  const { SITE_CONTENT_SEED, getAllSeedDocuments, validateSeedSnapshot } =
    loadTypeScriptSeedModules();

  console.log(`🌱 Sanity Seed CLI — ${infra.projectName} (${projectId})`);
  console.log(`   Dataset: ${opts.dataset} | Modo: ${opts.dryRun ? 'DRY-RUN' : 'APPLY'}`);

  const validation = validateSeedSnapshot(SITE_CONTENT_SEED, manifest);
  if (!validation.valid) {
    console.error('❌ Falha na validação do snapshot canônico:');
    validation.errors.forEach(e => console.error(`   - ${e}`));
    process.exit(1);
  }
  console.log(
    `✓ Snapshot validado: ${validation.stats.totalDocuments} docs, ${validation.stats.totalReferencesChecked} refs, ${validation.stats.totalAssetPathsChecked} assets.`
  );

  let docs = getAllSeedDocuments(SITE_CONTENT_SEED);
  if (opts.only) {
    docs = docs.filter(d => opts.only.has(d._type));
    console.log(`   Filtro --only ativo: ${docs.length} documento(s) selecionado(s).`);
  }

  const mutationOp =
    opts.dataset === 'production' && !opts.overwritePublished
      ? 'createIfNotExists'
      : 'createOrReplace';

  if (opts.dryRun) {
    if (!opts.skipAssets) {
      await uploadAssetsDeduplicated(projectId, apiVersion, opts.dataset, null, manifest, true);
    }
    console.log(`\n📄 [Dry-Run] Operação: ${mutationOp} em ${docs.length} documento(s):`);
    for (const d of docs) {
      console.log(`   - [${d._type}] ${d._id}`);
    }
    console.log('\n✅ Dry-run concluído sem mutações.');
    return;
  }

  const token = resolveWriteToken();
  if (!token) {
    console.error('❌ Nenhum token de escrita encontrado.');
    console.error(
      '   Defina `SANITY_API_WRITE_TOKEN` no `.env.local` ou autentique com `npx sanity login`.'
    );
    process.exit(1);
  }

  if (!opts.skipAssets) {
    await uploadAssetsDeduplicated(projectId, apiVersion, opts.dataset, token, manifest, false);
  }

  console.log(`\n📄 [Docs] Aplicando ${mutationOp} para ${docs.length} documento(s)...`);
  const result = await mutateDocuments(
    projectId,
    apiVersion,
    opts.dataset,
    token,
    docs,
    mutationOp
  );
  console.log(`✅ Transação concluída! transactionId=${result.transactionId || 'ok'}`);
}

main().catch(err => {
  console.error('\n❌ Erro no Sanity Seed CLI:', err.message);
  process.exit(1);
});
