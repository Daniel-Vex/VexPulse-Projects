import { DatabaseSync } from 'node:sqlite';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { AppError } from './errors.mjs';

const hash = value => createHash('sha256').update(value).digest('hex');
const pilotKey = 'vexprojects';
const pilotName = 'VexProjects';

export function openStore(path, now = Date.now) {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(path);
  db.exec('PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000; PRAGMA journal_mode = WAL;');
  const schema = db.prepare('PRAGMA user_version').get().user_version;
  if (schema > 1) {
    db.close();
    throw new Error('A versão do banco é mais recente que a aplicação.');
  }
  // The increment is intentionally bound to one installation and one pilot.
  if (schema === 0) db.exec(`
    BEGIN IMMEDIATE;
    CREATE TABLE IF NOT EXISTS installation (
      singleton INTEGER PRIMARY KEY CHECK (singleton = 1), portal_origin TEXT NOT NULL,
      member_id TEXT NOT NULL, client_id TEXT NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, last_login INTEGER NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS sessions (
      digest TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id), expires_at INTEGER NOT NULL
    ) STRICT;
    CREATE INDEX IF NOT EXISTS sessions_by_expiry ON sessions(expires_at);
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY, pilot_key TEXT NOT NULL UNIQUE CHECK (pilot_key = 'vexprojects'),
      title TEXT NOT NULL CHECK (title = 'VexProjects'),
      outcome TEXT NOT NULL CHECK (length(outcome) BETWEEN 10 AND 1200),
      manager_id TEXT NOT NULL REFERENCES users(id),
      created_by TEXT NOT NULL REFERENCES users(id),
      created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
      version INTEGER NOT NULL CHECK (version > 0)
    ) STRICT;
    CREATE TABLE IF NOT EXISTS participants (
      project_id TEXT NOT NULL REFERENCES projects(id),
      user_id TEXT NOT NULL REFERENCES users(id),
      PRIMARY KEY (project_id, user_id)
    ) STRICT;
    CREATE TABLE IF NOT EXISTS audit (
      id INTEGER PRIMARY KEY, project_id TEXT NOT NULL REFERENCES projects(id),
      actor_id TEXT NOT NULL REFERENCES users(id), action TEXT NOT NULL,
      version INTEGER NOT NULL, created_at TEXT NOT NULL, detail TEXT NOT NULL
    ) STRICT;
    PRAGMA user_version = 1;
    COMMIT;
  `);

  const stmt = sql => db.prepare(sql);
  const current = stmt('SELECT * FROM projects WHERE pilot_key = ?');
  const known = stmt('SELECT id, name FROM users WHERE id = ?');
  const membership = stmt('SELECT 1 FROM participants WHERE project_id = ? AND user_id = ?');
  const log = stmt('INSERT INTO audit (project_id, actor_id, action, version, created_at, detail) VALUES (?, ?, ?, ?, ?, ?)');
  const timestamp = () => new Date(now()).toISOString();

  function transaction(action) {
    db.exec('BEGIN IMMEDIATE');
    try {
      const result = action();
      db.exec('COMMIT');
      return result;
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  }

  function roleOf(row, actor) {
    if (actor.isPmo) return 'pmo';
    if (row.manager_id === actor.id) return 'gp';
    return membership.get(row.id, actor.id) ? 'participant' : null;
  }

  function format(row, actor) {
    const role = roleOf(row, actor);
    if (!role) throw new AppError(404, 'Projeto não encontrado.');
    return {
      id: row.id,
      title: row.title,
      outcome: row.outcome,
      status: 'draft',
      manager: known.get(row.manager_id),
      role,
      version: row.version,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      canEdit: role !== 'participant',
      canManageAccess: role === 'pmo',
    };
  }

  function requireProject(actor, id, version) {
    const row = current.get(pilotKey);
    if (!row || row.id !== id || !roleOf(row, actor)) throw new AppError(404, 'Projeto não encontrado.');
    if (version !== undefined && row.version !== version) {
      throw new AppError(409, 'O projeto mudou em outra sessão. Atualize a tela antes de gravar.');
    }
    return row;
  }

  function requirePmo(actor) {
    if (!actor.isPmo) throw new AppError(403, 'Apenas o PMO pode executar esta ação.');
  }

  return {
    bindInstallation({ bitrixOrigin, memberId, clientId }) {
      transaction(() => {
        stmt('INSERT OR IGNORE INTO installation VALUES (1, ?, ?, ?)').run(bitrixOrigin, memberId, clientId);
        const saved = stmt('SELECT * FROM installation WHERE singleton = 1').get();
        if (saved.portal_origin !== bitrixOrigin || saved.member_id !== memberId || saved.client_id !== clientId) {
          throw new Error('O banco pertence a outro portal ou aplicativo Bitrix24.');
        }
      });
    },
    createSession(identity, ttl, previousToken) {
      const token = randomBytes(32).toString('base64url');
      const at = now();
      transaction(() => {
        stmt(`INSERT INTO users (id, name, last_login) VALUES (?, ?, ?)
          ON CONFLICT(id) DO UPDATE SET name = excluded.name, last_login = excluded.last_login`)
          .run(identity.id, identity.name, at);
        stmt('DELETE FROM sessions WHERE expires_at <= ?').run(at);
        if (previousToken) stmt('DELETE FROM sessions WHERE digest = ?').run(hash(previousToken));
        stmt('INSERT INTO sessions VALUES (?, ?, ?)').run(hash(token), identity.id, at + ttl * 1000);
      });
      return token;
    },
    findSession(token) {
      if (!token) return null;
      return stmt(`SELECT users.id, users.name FROM sessions JOIN users ON users.id = sessions.user_id
        WHERE digest = ? AND expires_at > ?`).get(hash(token), now()) ?? null;
    },
    revokeSession(token) {
      if (token) stmt('DELETE FROM sessions WHERE digest = ?').run(hash(token));
    },
    getPilot(actor) {
      const row = current.get(pilotKey);
      if (!row) {
        if (!actor.isPmo) throw new AppError(404, 'Projeto não encontrado.');
        return null;
      }
      return format(row, actor);
    },
    createPilot(actor, outcome) {
      requirePmo(actor);
      return transaction(() => {
        const previous = current.get(pilotKey);
        if (previous) return { created: false, project: format(previous, actor) };
        const id = randomUUID();
        const at = timestamp();
        stmt('INSERT INTO projects VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)')
          .run(id, pilotKey, pilotName, outcome, actor.id, actor.id, at, at);
        log.run(id, actor.id, 'project.opened', 1, at, JSON.stringify({ managerId: actor.id }));
        return { created: true, project: format(current.get(pilotKey), actor) };
      });
    },
    updateOutcome(actor, id, version, outcome) {
      return transaction(() => {
        const row = requireProject(actor, id);
        if (roleOf(row, actor) === 'participant') throw new AppError(403, 'Seu perfil pode consultar o rascunho.');
        requireProject(actor, id, version);
        if (row.outcome === outcome) return format(row, actor);
        const at = timestamp();
        stmt('UPDATE projects SET outcome = ?, updated_at = ?, version = version + 1 WHERE id = ?')
          .run(outcome, at, id);
        log.run(id, actor.id, 'project.outcome_updated', version + 1, at, '{}');
        return format(current.get(pilotKey), actor);
      });
    },
    getAccess(actor, id) {
      const row = requireProject(actor, id);
      requirePmo(actor);
      const participants = stmt(`SELECT users.id, users.name FROM participants
        JOIN users ON users.id = participants.user_id WHERE project_id = ? ORDER BY users.name, users.id`).all(id);
      return { manager: known.get(row.manager_id), participants };
    },
    assignAccess(actor, id, version, userId, operation) {
      return transaction(() => {
        const row = requireProject(actor, id);
        requirePmo(actor);
        requireProject(actor, id, version);
        if (!known.get(userId)) throw new AppError(422, 'Peça que a pessoa abra o VP pelo Bitrix24 antes de atribuir acesso.');
        let change;
        if (operation === 'manager') {
          if (row.manager_id === userId) return format(row, actor);
          change = stmt('UPDATE projects SET manager_id = ? WHERE id = ?').run(userId, id);
        } else if (operation === 'add-participant') {
          change = stmt('INSERT OR IGNORE INTO participants VALUES (?, ?)').run(id, userId);
        } else {
          change = stmt('DELETE FROM participants WHERE project_id = ? AND user_id = ?').run(id, userId);
        }
        if (change.changes === 0) return format(row, actor);
        const at = timestamp();
        stmt('UPDATE projects SET updated_at = ?, version = version + 1 WHERE id = ?').run(at, id);
        const detail = operation === 'manager' ? { userId, previousManagerId: row.manager_id } : { userId };
        log.run(id, actor.id, 'access.' + operation, version + 1, at, JSON.stringify(detail));
        return format(current.get(pilotKey), actor);
      });
    },
    close() { db.close(); },
  };
}
