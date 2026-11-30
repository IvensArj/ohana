import {organization} from './demo-data.js';
import {escape, href, icon, link} from './ui.js';

const publicLinks = [
  ['Explorar', 'explorar'],
  ['Minhas solicitações', 'minhas-solicitacoes'],
];
const orgLinks = [
  ['Visão geral', 'painel', 'grid'],
  ['Meus animais', 'animais', 'animal'],
  ['Solicitações', 'solicitacoes', 'records'],
];

function navigation(links, view, label, lastRequest) {
  return `<nav class="section-nav" aria-label="${label}">${links.map(([text, route, symbol]) => {
    const current = view.active === route ? ` aria-current="${view.page === route ? 'page' : 'location'}"` : '';
    return `<a href="${href(route, route === 'minhas-solicitacoes' ? lastRequest : undefined)}"${current}>
      ${symbol ? icon(symbol) : ''}<span>${text}</span>
    </a>`;
  }).join('')}</nav>`;
}

export function header(view, lastRequest) {
  const {page, area} = view;
  const home = {access: 'login', adoption: 'explorar', org: 'painel'}[area];
  const isAccess = area === 'access';
  const mainAction = page === 'login'
    ? link('Criar conta', 'tipo-de-conta', {style: 'outline', arrow: true})
    : `<a class="nav-action" href="${href('login')}">Início da demo${icon('arrow')}</a>`;

  return `<header class="site-header">
    <div class="wrap header-inner">
      <a class="wordmark" href="${href(home)}" aria-label="Ohana, início">
        <img src="assets/logo-blue.png" alt="" width="540" height="142">
      </a>
      ${area === 'adoption' ? navigation(publicLinks, view, 'Área de adoção', lastRequest) : ''}
      ${area === 'org' ? '<span class="org-header-label">Área da ONG</span>' : ''}
      <div class="header-action">
        ${isAccess ? mainAction : `<a class="nav-action" href="${href('login')}">${icon('exit')} Sair</a>`}
      </div>
    </div>
  </header>`;
}

export function orgSidebar(view) {
  return `<aside class="org-nav paper">
    <div class="org-identity">
      <span class="org-symbol"><img src="assets/brand-house-paw.png" width="41" height="41" alt=""></span>
      <div><strong>${escape(organization)}</strong><span>Painel da ONG</span></div>
    </div>
    ${navigation(orgLinks, view, 'Painel da ONG')}
  </aside>`;
}

export function footer() {
  return `<footer class="site-footer"><div class="wrap footer-inner">
    <span>Ohana <span class="footer-divider" aria-hidden="true">·</span> Protótipo demonstrativo</span>
    <button type="button" class="text-button" data-credits>Créditos das imagens</button>
  </div></footer>`;
}
