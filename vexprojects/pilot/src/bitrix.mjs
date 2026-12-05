import { createHash, timingSafeEqual } from 'node:crypto';
import { USER_ID_PATTERN } from './config.mjs';
import { AppError } from './errors.mjs';

function matchesSecret(received, expected) {
  if (!received || !expected) return false;
  const digest = value => createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(received), digest(expected));
}

export function readLaunch(query, form, config) {
  const domain = query.get('DOMAIN') ?? form.get('DOMAIN');
  if (domain?.toLowerCase() !== new URL(config.bitrixOrigin).host ||
      form.get('member_id') !== config.memberId ||
      !matchesSecret(form.get('APPLICATION_TOKEN'), config.applicationToken)) {
    throw new AppError(403, 'Abra o aplicativo pelo portal autorizado do Bitrix24.');
  }
  const token = form.get('AUTH_ID');
  if (!token || token.length > 2048) throw new AppError(401, 'Abra o VP novamente pelo Bitrix24.');
  const declaredExpiry = form.get('AUTH_EXPIRES');
  const ttl = declaredExpiry === null ? 900 : Number(declaredExpiry);
  if (!Number.isInteger(ttl) || ttl < 1) throw new AppError(401, 'A autorização do Bitrix24 expirou.');
  return { token, ttl: Math.min(ttl, 900) };
}

export async function callProfileMethod(method, token, origin, fetcher = fetch) {
  let response;
  try {
    response = await fetcher(new URL('/rest/' + method, origin), {
      method: 'POST',
      body: new URLSearchParams({ auth: token }),
      redirect: 'error',
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    throw new AppError(503, 'Não foi possível confirmar seu acesso. Tente abrir o VP novamente.');
  }
  if (response.status >= 500 || response.status === 429) {
    throw new AppError(503, 'O Bitrix24 está temporariamente indisponível.');
  }
  const envelope = await response.json().catch(() => null);
  if (!response.ok || !envelope?.result || envelope.error) {
    throw new AppError(401, 'O Bitrix24 não confirmou sua autorização. Abra o VP novamente.');
  }
  return envelope.result;
}

export async function verifyIdentity(token, config, fetcher = fetch) {
  const app = await callProfileMethod('app.info', token, config.bitrixOrigin, fetcher);
  if (app.CODE !== config.clientId || app.INSTALLED !== true) {
    throw new AppError(403, 'A autorização não pertence ao aplicativo configurado para o VP.');
  }
  const user = await callProfileMethod('user.current', token, config.bitrixOrigin, fetcher);
  const id = String(user.ID ?? '');
  if (!USER_ID_PATTERN.test(id) || user.ACTIVE !== true) {
    throw new AppError(403, 'A conta corporativa não está ativa ou não pôde ser confirmada.');
  }
  const name = [user.NAME, user.LAST_NAME].filter(part => typeof part === 'string')
    .join(' ').trim().slice(0, 120) || 'Usuário ' + id;
  return { id, name };
}
