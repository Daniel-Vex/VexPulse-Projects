import { loadConfig } from './config.mjs';
import { createHttpServer } from './http.mjs';
import { openStore } from './store.mjs';

const config = loadConfig();
const store = openStore(config.databasePath);
try {
  store.bindInstallation(config);
} catch (error) {
  store.close();
  throw error;
}

const server = createHttpServer({ config, store });
server.listen(config.port, config.bindHost, () => {
  console.log('VexProjects escutando em ' + config.bindHost + ':' + config.port);
});
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => server.close(() => store.close()));
}
