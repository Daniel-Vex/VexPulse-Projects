const view = document.querySelector('#view');
const message = document.querySelector('#message');
const identity = document.querySelector('#identity');
const signOut = document.querySelector('#sign-out');
const theme = document.querySelector('#theme');
const themeIcon = document.querySelector('#theme-icon');
const themePreference = matchMedia('(prefers-color-scheme: dark)');
let session;
let chosenTheme;

function element(tag, properties = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(properties)) {
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else node.setAttribute(key, value);
  }
  node.append(...children);
  return node;
}

function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  const label = dark ? 'Ativar tema claro' : 'Ativar tema escuro';
  theme.setAttribute('aria-label', label);
  theme.title = label;
  themeIcon.setAttribute('d', dark ?
    'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z' :
    'M21 12.8A9 9 0 0 1 11.2 3 9 9 0 1 0 21 12.8Z');
}

function feedback(text = '', error = false) {
  message.textContent = text;
  message.dataset.error = String(error);
}

async function api(path, method = 'GET', data) {
  const response = await fetch(path, {
    method,
    credentials: 'same-origin',
    headers: data === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: data === undefined ? undefined : JSON.stringify(data),
  }).catch(() => { throw new Error('Sem conexão com o VP. Tente novamente.'); });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result) {
    const failure = new Error(result?.error || 'O VP não conseguiu responder. Tente novamente.');
    failure.status = response.status;
    throw failure;
  }
  return result;
}

function setSignedOut(text) {
  session = undefined;
  identity.textContent = '';
  signOut.hidden = true;
  view.replaceChildren();
  feedback(text);
}

async function run(button, action) {
  if (button.disabled) return;
  button.disabled = true;
  feedback();
  try { await action(); }
  catch (error) {
    if (error.status === 401) setSignedOut(error.message);
    else feedback(error.message, true);
  } finally {
    button.disabled = false;
  }
}

function actions(...nodes) {
  return element('div', { class: 'actions' }, ...nodes);
}
function cardBody(...nodes) {
  return element('div', { class: 'card-body' }, ...nodes);
}
function card(...nodes) {
  return element('section', { class: 'card' }, ...nodes);
}
function muted(text) {
  return element('p', { class: 'muted', text });
}
function formGroup(label, id, field) {
  return element('div', { class: 'form-group' }, element('label', { for: id, text: label }), field);
}

function resultField(value) {
  const field = element('textarea', { id: 'outcome', name: 'outcome', minlength: '10', maxlength: '1200', required: '' });
  field.value = value;
  return field;
}

function openingForm() {
  const form = element('form', { class: 'card' });
  const outcome = resultField('Usar o VexProjects para planejar, acompanhar e revisar a própria evolução do produto.');
  const create = element('button', { class: 'primary', type: 'submit', text: 'Criar rascunho' });
  form.append(
    cardBody(element('h2', { text: 'Primeiro projeto' }),
      formGroup('Nome do projeto', 'project-title', element('input', { id: 'project-title', value: 'VexProjects', readonly: '' })),
      formGroup('Resultado esperado', 'outcome', outcome),
      muted('Gestor inicial: ' + session.user.name + '. O PMO pode ajustar o gestor após a abertura.')),
    actions(create),
  );
  form.addEventListener('submit', event => {
    event.preventDefault();
    void run(create, async () => {
      const { project, created } = await api('/api/projects/pilot', 'POST', { outcome: outcome.value });
      await renderProject(project);
      feedback(created ? 'Rascunho VexProjects criado.' : 'O rascunho VexProjects já existe. Registro reaberto.');
    });
  });
  return form;
}

function projectCard(project) {
  const header = [element('h2', { text: project.title }),
    element('span', { class: 'status', text: 'Rascunho' })];
  if (!project.canEdit) return card(cardBody(...header,
    element('h3', { text: 'Resultado esperado' }), element('p', { text: project.outcome })));
  const path = '/api/projects/' + project.id;
  const form = element('form', { class: 'card' });
  const outcome = resultField(project.outcome);
  const save = element('button', { class: 'primary', type: 'submit', text: 'Salvar rascunho' });
  form.append(cardBody(...header, formGroup('Resultado esperado', 'outcome', outcome)), actions(save));
  form.addEventListener('submit', event => {
    event.preventDefault();
    void run(save, async () => {
      const updated = await api(path, 'PATCH', { outcome: outcome.value, version: project.version });
      await renderProject(updated.project);
      feedback('Rascunho salvo.');
    });
  });
  return form;
}

function memberLine(person, onRemove) {
  const row = element('div', { class: 'member' }, element('span', { text: person.name + ' · ' + person.id }));
  if (onRemove) {
    const remove = element('button', { type: 'button', text: 'Remover', 'aria-label': 'Remover acesso de ' + person.name });
    remove.addEventListener('click', () => void run(remove, () => onRemove(person.id)));
    row.append(remove);
  }
  return row;
}

async function accessCard(project) {
  const path = '/api/projects/' + project.id + '/access';
  const access = await api(path);
  const userId = element('input', {
    id: 'access-user', inputmode: 'numeric', pattern: '[1-9][0-9]{0,19}', required: '',
  });
  const select = element('select', { id: 'access-role' },
    element('option', { value: 'add-participant', text: 'Participante · consulta' }),
    element('option', { value: 'manager', text: 'Gerente do projeto · edição' }));
  const apply = element('button', { type: 'submit', text: 'Atribuir perfil' });
  const saveAccess = async (id, operation) => {
    const result = await api(path, 'PUT', { userId: id, operation, version: project.version });
    await renderProject(result.project);
    feedback(operation === 'remove-participant' ? 'Acesso de participante removido.' : 'Perfil atualizado.');
  };
  const form = element('form', { class: 'card' },
    cardBody(element('h2', { text: 'Acessos do projeto' }),
      muted('Gestor: ' + access.manager.name + ' · ' + access.manager.id),
      element('h3', { text: 'Participantes' }),
      ...(access.participants.length
        ? access.participants.map(person => memberLine(person, id => saveAccess(id, 'remove-participant')))
        : [muted('Ainda não há participantes neste projeto.')]),
      formGroup('ID da pessoa no Bitrix24', 'access-user', userId),
      formGroup('Perfil no projeto', 'access-role', select),
      muted('A pessoa precisa ter aberto o VP pelo Bitrix24 ao menos uma vez.')),
    actions(apply));
  form.addEventListener('submit', event => {
    event.preventDefault();
    void run(apply, () => saveAccess(userId.value, select.value));
  });
  return form;
}

async function renderProject(project) {
  if (!project) {
    view.replaceChildren(element('div', { class: 'grid' }, openingForm(),
      card(cardBody(element('h2', { text: 'O que será criado' }),
        muted('Um rascunho compartilhado do próprio VexProjects, disponível ao reabrir o painel.')))));
    return;
  }
  const roles = { pmo: 'PMO', gp: 'Gerente do projeto', participant: 'Participante' };
  const sidebar = element('div', { class: 'stack' },
    card(cardBody(element('h2', { text: 'Detalhes da abertura' }),
      muted('Seu perfil: ' + roles[project.role]),
      muted('Gestor: ' + project.manager.name),
      muted('Versão ' + project.version))));
  if (project.canManageAccess) sidebar.append(await accessCard(project));
  view.replaceChildren(element('div', { class: 'grid' }, projectCard(project), sidebar));
}

setTheme(themePreference.matches);
themePreference.addEventListener('change', event => {
  if (chosenTheme === undefined) setTheme(event.matches);
});
theme.addEventListener('click', () => {
  chosenTheme = document.documentElement.dataset.theme !== 'dark';
  setTheme(chosenTheme);
});
signOut.addEventListener('click', () => void run(signOut, async () => {
  await api('/api/session', 'DELETE');
  setSignedOut('Sessão encerrada. Reabra o aplicativo pelo Bitrix24 para entrar.');
}));

async function initialize() {
  try {
    session = await api('/api/session');
    identity.textContent = session.user.name + ' · ID ' + session.user.id;
    signOut.hidden = false;
    const { project } = await api('/api/projects/pilot');
    await renderProject(project);
    feedback();
  } catch (error) {
    if (error.status === 401) setSignedOut(error.message);
    else feedback(error.status === 404 ? 'Você não tem projetos disponíveis no VP.' : error.message, error.status !== 404);
  }
}
void initialize();
