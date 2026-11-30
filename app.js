import {dogs} from './scripts/demo-data.js';
import {footer, header, orgSidebar} from './scripts/shell.js';
import {accountType, landing, registration} from './scripts/views/access.js';
import {adoptionForm, catalog, confirmation, myRequests, publicProfile} from './scripts/views/adoption.js?v=a9a3e7a';
import {animalDetail, animalForm, animals, dashboard, receivedRequests, requestDetail} from './scripts/views/ong.js';

const routes = {
  login: {area: 'access', render: landing},
  'tipo-de-conta': {area: 'access', render: accountType},
  'cadastro-usuario': {area: 'access', render: () => registration(false)},
  'cadastro-ong': {area: 'access', render: () => registration(true)},
  explorar: {area: 'adoption', render: catalog},
  'perfil-animal': {area: 'adoption', active: 'explorar', render: publicProfile},
  adocao: {area: 'adoption', active: 'explorar', render: adoptionForm},
  confirmacao: {area: 'adoption', active: 'minhas-solicitacoes', render: confirmation},
  'minhas-solicitacoes': {area: 'adoption', render: myRequests},
  painel: {area: 'org', render: dashboard},
  animais: {area: 'org', render: animals},
  'novo-animal': {area: 'org', active: 'animais', render: () => animalForm()},
  'editar-animal': {area: 'org', active: 'animais', render: animalForm},
  'detalhes-animal': {area: 'org', active: 'animais', render: animalDetail},
  solicitacoes: {area: 'org', render: receivedRequests},
  'detalhe-solicitacao': {area: 'org', active: 'solicitacoes', render: requestDetail},
};

const app = document.querySelector('#app');
const credits = document.querySelector('#creditos');
let lastRequest = 'mel';
let landingSeen = false;
let pendingFeedback;
let toastTimeout;

function showToast(message) {
  const toast = app.querySelector('.toast');
  toast.textContent = message;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.textContent = '';
  }, 3600);
}

function render(focusHeading = false) {
  const [requestedPage, requestedDog] = location.hash.startsWith('#/')
    ? location.hash.slice(2).split('/')
    : [];
  const page = Object.hasOwn(routes, requestedPage) ? requestedPage : 'login';
  const route = routes[page];
  const knownDog = Object.hasOwn(dogs, requestedDog);
  const dog = knownDog ? requestedDog : (page === 'minhas-solicitacoes' ? lastRequest : 'mel');
  const view = {page, area: route.area, active: route.active || page};

  if (page === 'login') lastRequest = 'mel';
  if (page === 'confirmacao' || (page === 'minhas-solicitacoes' && knownDog)) lastRequest = dog;

  app.dataset.area = view.area;
  app.dataset.page = page;
  app.toggleAttribute('data-hero-entrance', page === 'login' && !landingSeen);
  if (page === 'login') landingSeen = true;

  const main = `<main id="conteudo" class="site-main">${route.render(dog)}</main>`;
  const content = view.area === 'org' ? `<div class="wrap org-layout">${orgSidebar(view)}${main}</div>` : main;
  app.innerHTML = header(view, lastRequest) + content + footer() + '<div class="toast" role="status" aria-live="polite"></div>';

  const heading = app.querySelector('h1');
  document.title = `${heading.textContent.trim().replace(/\s+/g, ' ')} · Ohana`;
  if (focusHeading) {
    window.scrollTo(0, 0);
    heading.focus({preventScroll: true});
  }

  if (pendingFeedback?.destination === location.hash) showToast(pendingFeedback.message);
  pendingFeedback = undefined;
}

function normalize(text) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
}

function applyFilters(filters) {
  const search = filters.querySelector('input');
  const selects = [...filters.querySelectorAll('select')];
  const category = selects.at(-1);
  const state = selects.length === 2 ? selects[0] : null;
  const query = normalize(search.value);
  let visible = 0;

  for (const row of app.querySelectorAll('[data-filter-row]')) {
    row.hidden = !normalize(row.dataset.search).includes(query) ||
      (category.selectedIndex > 0 && category.value !== row.dataset.category) ||
      (state?.selectedIndex > 0 && state.value !== row.dataset.state);
    if (!row.hidden) visible += 1;
  }

  app.querySelector('[data-empty]').hidden = visible > 0;
  const count = app.querySelector('[data-count]');
  count.textContent = `${visible} ${visible === 1 ? count.dataset.singular : count.dataset.plural}`;
  filters.querySelector('[data-clear-filters]').hidden = !query && !selects.some(select => select.selectedIndex > 0);
}

app.addEventListener('submit', event => {
  const {go, message} = event.target.dataset;
  if (!go) return;
  event.preventDefault();
  if (message) pendingFeedback = {destination: go, message};
  location.hash = go;
});

app.addEventListener('input', event => {
  const filters = event.target.closest('[data-filters]');
  if (filters && event.target.matches('input')) applyFilters(filters);
});
app.addEventListener('change', event => {
  const filters = event.target.closest('[data-filters]');
  if (filters && event.target.matches('select')) applyFilters(filters);
});

app.addEventListener('click', event => {
  const clear = event.target.closest('[data-clear-filters]');
  if (clear) {
    const filters = clear.closest('[data-filters]');
    const search = filters.querySelector('input');
    search.value = '';
    for (const select of filters.querySelectorAll('select')) select.selectedIndex = 0;
    search.focus();
    applyFilters(filters);
    return;
  }

  if (event.target.closest('[data-credits]')) {
    credits.showModal();
    return;
  }

  const thumbnail = event.target.closest('[data-photo]');
  if (thumbnail) {
    app.querySelector('.profile-photo').src = 'assets/' + thumbnail.dataset.photo;
    for (const button of thumbnail.parentElement.children) {
      button.setAttribute('aria-pressed', String(button === thumbnail));
    }
    return;
  }

  const feedback = event.target.closest('[data-toast]');
  if (feedback) showToast(feedback.dataset.toast);
});

document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  app.querySelector('h1').focus();
});
window.addEventListener('hashchange', () => render(true));
render();
