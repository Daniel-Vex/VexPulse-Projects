import { createServer } from 'node:https';
import { request as httpRequest } from 'node:http';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { callProfileMethod } from '../src/bitrix.mjs';
import { USER_ID_PATTERN } from '../src/config.mjs';

const localHost = '127.0.0.1';
const tlsPort = 4443;
const backendPort = 4177;
const launchPath = '/bitrix/launch';
const browserHost = localHost + ':' + tlsPort;
const [directory, portalAddress, clientId, administratorId] = process.argv.slice(2);
const portal = new URL(portalAddress);
if (!directory || portal.protocol !== 'https:' || portal.href !== portal.origin + '/' ||
    !/^local\.[A-Za-z0-9._-]+$/.test(clientId ?? '') || !USER_ID_PATTERN.test(administratorId ?? '')) {
  throw new Error('Informe a pasta privada, a origem HTTPS do portal, o client_id e o ID do administrador.');
}

const reference = join(directory, 'bitrix-installation.json');
const enrollUntil = Date.now() + 10 * 60 * 1000;
const credentials = {
  pfx: readFileSync(join(directory, 'localhost.pfx')),
  passphrase: readFileSync(join(directory, 'localhost.pass'), 'utf8').trim(),
  minVersion: 'TLSv1.2',
};

function reply(res, status, message) {
  res.writeHead(status, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Security-Policy': "default-src 'none'; frame-ancestors " + portal.origin,
    'Referrer-Policy': 'no-referrer',
  });
  res.end(message);
}

async function enroll(req, res, url) {
  if (Date.now() > enrollUntil) return reply(res, 503, 'Janela de configuração encerrada.');
  if (req.method !== 'POST' || url.pathname !== launchPath) {
    return reply(res, 200, 'HTTPS local do VexProjects ativo. Abra o app pelo Bitrix24 para vincular a instalação.');
  }
  if (req.headers.origin !== portal.origin ||
      req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/x-www-form-urlencoded') {
    return reply(res, 403, 'A configuração exige uma abertura pelo portal autorizado.');
  }

  const chunks = [];
  let length = 0;
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    length += chunk.length;
    if (length > 16384) {
      req.resume();
      return reply(res, 413, 'Solicitação muito grande.');
    }
    chunks.push(chunk);
  }
  const body = new URLSearchParams(Buffer.concat(chunks).toString('utf8'));
  const domain = url.searchParams.get('DOMAIN') ?? body.get('DOMAIN');
  const oauth = body.get('AUTH_ID');
  const applicationToken = body.get('APPLICATION_TOKEN');
  const memberId = body.get('member_id');
  if (domain?.toLowerCase() !== portal.host || !oauth || oauth.length > 2048 ||
      !applicationToken || applicationToken.length > 2048 || !memberId || memberId.length > 256) {
    return reply(res, 403, 'O Bitrix24 não enviou os dados necessários ao vínculo.');
  }

  const app = await callProfileMethod('app.info', oauth, portal.origin);
  if (app.CODE !== clientId || app.STATUS !== 'L' || app.INSTALLED !== true) {
    console.error('Vínculo recusado pela aplicação: ' + JSON.stringify({
      codeMatches: app.CODE === clientId, local: app.STATUS === 'L', installed: app.INSTALLED === true,
    }));
    return reply(res, 403, 'O Bitrix24 retornou um aplicativo diferente do cadastrado para este teste.');
  }

  const user = await callProfileMethod('user.current', oauth, portal.origin);
  if (String(user.ID) !== administratorId ||
      await callProfileMethod('user.admin', oauth, portal.origin) !== true) {
    return reply(res, 403, 'Use a conta administradora designada para vincular o aplicativo.');
  }

  try {
    writeFileSync(reference, JSON.stringify({ clientId: app.CODE, memberId, applicationToken }),
      { flag: 'wx', mode: 0o600 });
    console.log('Instalação local confirmada pelo Bitrix24.');
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
  }
  reply(res, 200, 'Instalação confirmada. Reabra o aplicativo quando o contêiner estiver ativo.');
}

function proxy(req, res) {
  const headers = {};
  for (const name of ['accept', 'content-type', 'content-length', 'cookie', 'origin']) {
    if (req.headers[name]) headers[name] = req.headers[name];
  }

  const upstream = httpRequest({
    host: localHost, port: backendPort, method: req.method, path: req.url, headers, timeout: 10000,
  }, response => {
    res.writeHead(response.statusCode, response.headers);
    response.pipe(res);
  });
  upstream.on('timeout', () => upstream.destroy());
  upstream.on('error', () => {
    if (res.headersSent) return res.destroy();
    reply(res, 503, 'VexProjects ainda não está disponível no Docker local.');
  });
  req.on('aborted', () => upstream.destroy());
  req.pipe(upstream);
}

const server = createServer({ ...credentials, headersTimeout: 8000, requestTimeout: 15000 }, (req, res) => {
  if (req.headers.host !== browserHost || !req.url?.startsWith('/') || req.url.startsWith('//')) {
    return reply(res, 403, 'Endereço local não autorizado.');
  }
  if (existsSync(reference)) return proxy(req, res);

  enroll(req, res, new URL(req.url, 'https://' + browserHost)).catch(error => {
    console.error('Vínculo local recusado: ' + (error.status ?? 'erro interno'));
    if (res.headersSent || res.destroyed) return res.destroy();
    reply(res, 403, 'O Bitrix24 não confirmou o vínculo. Abra novamente pelo portal autorizado.');
  });
});
server.listen(tlsPort, localHost, () => console.log('HTTPS do VexProjects disponível no loopback.'));
