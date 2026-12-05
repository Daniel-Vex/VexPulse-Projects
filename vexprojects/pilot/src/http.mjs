import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { AppError } from './errors.mjs';
import { USER_ID_PATTERN } from './config.mjs';
import { readLaunch, verifyIdentity } from './bitrix.mjs';

const cookieName = '__Host-vp_session';
const idPattern = /^\/[a-z]+\/projects\/([0-9a-f-]{36})(\/access)?$/;
const bodyLimit = 16 * 1024;

function readAssets() {
  return new Map([
    ['/', ['./../public/index.html', 'text/html; charset=utf-8']],
    ['/app.js', ['./../public/app.js', 'text/javascript; charset=utf-8']],
    ['/styles.css', ['./../public/styles.css', 'text/css; charset=utf-8']],
    ['/brand.svg', ['../../design/identidade/assinatura/vexprojects-horizontal-branco.svg', 'image/svg+xml']],
  ].map(([path, [file, type]]) => [path, { type, bytes: readFileSync(new URL(file, import.meta.url)) }]));
}

function responseHeaders(res, config) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Security-Policy',
    "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; " +
    "base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors " + config.bitrixOrigin);
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Content-Type-Options', 'nosniff');
}

function json(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(value));
}

function getToken(req) {
  const cookies = (req.headers.cookie ?? '').split(';').map(part => part.trim());
  const matching = cookies.filter(part => part.startsWith(cookieName + '='));
  if (matching.length !== 1) return null;
  const token = matching[0].slice(cookieName.length + 1);
  return /^[A-Za-z0-9_-]{43}$/.test(token) ? token : null;
}

function setSession(res, token, maxAge) {
  res.setHeader('Set-Cookie', cookieName + '=' + token +
    '; Path=/; Secure; HttpOnly; SameSite=None; Partitioned; Max-Age=' + maxAge);
}

async function requestBody(req, mediaType) {
  if (req.headers['content-type']?.split(';', 1)[0].trim().toLowerCase() !== mediaType) {
    throw new AppError(415, 'Formato da solicitação não aceito.');
  }
  if (Number(req.headers['content-length']) > bodyLimit) {
    throw new AppError(413, 'A solicitação excede o tamanho permitido.');
  }
  let size = 0;
  const chunks = [];
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > bodyLimit) {
      req.resume();
      throw new AppError(413, 'A solicitação excede o tamanho permitido.');
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

async function readJson(req) {
  const raw = await requestBody(req, 'application/json');
  let input;
  try { input = JSON.parse(raw); }
  catch { throw new AppError(400, 'Dados da solicitação inválidos.'); }
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new AppError(400, 'Dados da solicitação inválidos.');
  }
  return input;
}

function requireKeys(input, fields) {
  if (Object.keys(input).length !== fields.length ||
      fields.some(field => !Object.hasOwn(input, field))) {
    throw new AppError(400, 'A solicitação contém campos inválidos.');
  }
}

function outcomeOf(value) {
  const text = typeof value === 'string' ? value.trim() : '';
  if (text.length < 10 || text.length > 1200) {
    throw new AppError(422, 'Informe um resultado esperado de 10 a 1.200 caracteres.');
  }
  return text;
}

function versionOf(value) {
  if (!Number.isSafeInteger(value) || value < 1) throw new AppError(400, 'Versão do rascunho inválida.');
  return value;
}

function launchError(res, status, message) {
  // All messages passed here are application-owned, never response text from Bitrix.
  const escaped = message.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  res.writeHead(status, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<!doctype html><html lang="pt-BR"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>VexProjects · Acesso</title><link rel="stylesheet" href="/styles.css">' +
    '<main class="access-error"><h1>Acesso ao VexProjects</h1><p>' + escaped + '</p></main></html>');
}

export function createHttpServer({ config, store, identify = verifyIdentity }) {
  const assets = readAssets();

  async function handle(req, res) {
    responseHeaders(res, config);
    const url = new URL(req.url, config.origin);
    const path = url.pathname;
    const method = req.method;

    if (method === 'POST' && (path === '/' || path === '/bitrix/launch')) {
      const data = await requestBody(req, 'application/x-www-form-urlencoded');
      const launch = readLaunch(url.searchParams, new URLSearchParams(data), config);
      const identity = await identify(launch.token, config);
      const session = store.createSession(identity, launch.ttl, getToken(req));
      setSession(res, session, launch.ttl);
      res.writeHead(303, { Location: '/' });
      return res.end();
    }

    if ((method === 'GET' || method === 'HEAD') && assets.has(path)) {
      const { type, bytes } = assets.get(path);
      res.writeHead(200, { 'Content-Type': type, 'Content-Length': bytes.length });
      return res.end(method === 'HEAD' ? undefined : bytes);
    }

    if (!path.startsWith('/api/')) throw new AppError(404, 'Página não encontrada.');
    if (method !== 'GET' && req.headers.origin !== config.origin) {
      throw new AppError(403, 'Abra o painel para fazer esta alteração.');
    }
    const token = getToken(req);
    const user = store.findSession(token);
    if (!user) throw new AppError(401, 'Abra o VexProjects pelo Bitrix24 para iniciar uma sessão.');
    const actor = { ...user, isPmo: config.pmoIds.has(user.id) };

    if (path === '/api/session' && method === 'GET') {
      return json(res, 200, { user, isPmo: actor.isPmo });
    }
    if (path === '/api/session' && method === 'DELETE') {
      store.revokeSession(token);
      setSession(res, '', 0);
      return json(res, 200, { signedOut: true });
    }
    if (path === '/api/projects/pilot' && method === 'GET') {
      return json(res, 200, { project: store.getPilot(actor) });
    }
    if (path === '/api/projects/pilot' && method === 'POST') {
      const input = await readJson(req);
      requireKeys(input, ['outcome']);
      const result = store.createPilot(actor, outcomeOf(input.outcome));
      return json(res, result.created ? 201 : 200, result);
    }

    const match = path.match(idPattern);
    if (match && path.startsWith('/api/projects/')) {
      const [, id, access] = match;
      if (access && method === 'GET') return json(res, 200, store.getAccess(actor, id));
      if (access && method === 'PUT') {
        const input = await readJson(req);
        requireKeys(input, ['userId', 'version', 'operation']);
        if (typeof input.userId !== 'string' || !USER_ID_PATTERN.test(input.userId) ||
            !['manager', 'add-participant', 'remove-participant'].includes(input.operation)) {
          throw new AppError(422, 'Informe o ID corporativo e o perfil a alterar.');
        }
        const project = store.assignAccess(actor, id, versionOf(input.version), input.userId, input.operation);
        return json(res, 200, { project });
      }
      if (!access && method === 'PATCH') {
        const input = await readJson(req);
        requireKeys(input, ['outcome', 'version']);
        return json(res, 200, { project: store.updateOutcome(actor, id, versionOf(input.version), outcomeOf(input.outcome)) });
      }
    }
    throw new AppError(404, 'Recurso não encontrado.');
  }

  const server = createServer({ requestTimeout: 15000, headersTimeout: 8000 }, (req, res) => {
    handle(req, res).catch(error => {
      if (res.headersSent || res.destroyed) return res.destroy();
      const status = error instanceof AppError ? error.status : 500;
      const message = error instanceof AppError ? error.message : 'O VP não conseguiu concluir a operação.';
      if (status === 500) console.error('VP: falha interna em uma requisição.');
      if (req.method === 'POST' && !req.url.startsWith('/api/')) return launchError(res, status, message);
      json(res, status, { error: message });
    });
  });
  return server;
}
