import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';

export const USER_ID_PATTERN = /^[1-9][0-9]{0,19}$/;

function required(env, name) {
  const value = env[name]?.trim();
  if (!value) throw new Error('Preencha ' + name + '.');
  return value;
}

function secureOrigin(env, name) {
  let url;
  try {
    url = new URL(required(env, name));
  } catch {
    throw new Error(name + ' exige uma origem HTTPS.');
  }
  if (url.protocol !== 'https:' || url.username || url.password ||
      url.pathname !== '/' || url.search || url.hash) {
    throw new Error(name + ' exige uma origem HTTPS sem caminho ou credenciais.');
  }
  return url.origin;
}

export function loadConfig(env = process.env) {
  const origin = secureOrigin(env, 'VP_ORIGIN');
  const bitrixOrigin = secureOrigin(env, 'VP_BITRIX_ORIGIN');
  if (origin === bitrixOrigin) throw new Error('Configure uma origem própria para o VP.');
  const installation = env.VP_BITRIX_INSTALLATION_FILE
    ? readInstallation(env.VP_BITRIX_INSTALLATION_FILE)
    : {
        clientId: required(env, 'VP_BITRIX_CLIENT_ID'),
        memberId: required(env, 'VP_BITRIX_MEMBER_ID'),
        applicationToken: required(env, 'VP_BITRIX_APPLICATION_TOKEN'),
      };
  const { clientId, memberId, applicationToken } = installation;
  if (!/^local\.[A-Za-z0-9._-]+$/.test(clientId)) {
    throw new Error('Use o client_id do aplicativo local em VP_BITRIX_CLIENT_ID.');
  }
  const pmoIds = new Set(required(env, 'VP_PMO_USER_IDS').split(',').map(id => id.trim()));
  if ([...pmoIds].some(id => !USER_ID_PATTERN.test(id))) {
    throw new Error('VP_PMO_USER_IDS deve conter IDs numéricos separados por vírgulas.');
  }
  const port = Number(env.VP_PORT ?? 4177);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('VP_PORT inválida.');
  return {
    origin, bitrixOrigin, clientId, pmoIds, port,
    memberId, applicationToken,
    bindHost: env.VP_BIND_HOST || '127.0.0.1',
    databasePath: resolve(env.VP_DB_PATH || './data/pilot.sqlite'),
  };
}

function readInstallation(path) {
  try {
    const settings = JSON.parse(readFileSync(path, 'utf8'));
    for (const key of ['clientId', 'memberId', 'applicationToken']) {
      if (typeof settings[key] !== 'string' || !settings[key].trim()) throw new Error();
    }
    return settings;
  } catch {
    throw new Error('A referência de instalação Bitrix24 não pôde ser carregada.');
  }
}
