import {animalFacts, animalLocation, animalStatuses, dogs, organization, requestDate, requests, requestStatuses} from '../demo-data.js';
import {actions, back, badge, emptyMessage, escape, facts, field, filterBar, form, group, icon, intro, link, note, photo, resultCount, select, submit, table} from '../ui.js';

function requestRow(id) {
  return [
    `<strong>${escape(requests[id].name)}</strong>`, escape(dogs[id].name), badge(requests[id].status),
    link('Analisar', 'detalhe-solicitacao', {id, style: 'quiet', arrow: true}),
  ];
}

export function dashboard() {
  const animalCount = Object.keys(dogs).length;
  const requestCount = Object.values(requests).filter(request => request.status === 'Recebida').length;
  const stats = [
    {value: animalCount, label: 'Animais cadastrados', symbol: 'animal'},
    {value: animalCount, label: 'Disponíveis para adoção', symbol: 'check'},
    {value: requestCount, label: 'Solicitação nova', symbol: 'records'},
  ];

  return `<div class="dashboard">
    <section class="dashboard-banner paper">
      <div>
        ${intro('Visão geral', 'Animais e pedidos de adoção da ONG ' + organization + '.')}
        ${link('Cadastrar animal', 'novo-animal', {leading: 'plus', style: 'warm'})}
      </div>
      <div class="dashboard-mark" aria-hidden="true"><span class="brand-symbol"></span></div>
    </section>
    <dl class="stats" aria-label="Resumo da ONG">${stats.map(({value, label, symbol}) => `<div class="stat">
      <dt>${label}</dt><dd>${value}</dd><span class="stat-icon">${icon(symbol)}</span>
    </div>`).join('')}</dl>
    <section class="content-block">
      <div class="section-head">
        <h2>Últimas solicitações</h2>
        ${link('Ver solicitações', 'solicitacoes', {style: 'quiet', arrow: true})}
      </div>
      ${table(['Interessado', 'Animal', 'Status', 'Ação'], Object.keys(requests).slice(0, 2).map(requestRow), 'Últimas solicitações')}
    </section>
  </div>`;
}

export function animals() {
  const entries = Object.entries(dogs);
  const rows = entries.map(([id, dog]) => ({
    key: dog.name,
    category: 'Disponível',
    cells: [
      `<span class="table-animal">${photo(id, {decorative: true})}<strong>${escape(dog.name)}</strong></span>`,
      escape(dog.sex + ' / ' + dog.size),
      badge('Disponível'),
      actions(link('Detalhes', 'detalhes-animal', {id, style: 'quiet', arrow: true}), link('Editar', 'editar-animal', {id, style: 'quiet'})),
    ],
  }));

  return `<div class="admin-list">
    <div class="admin-title">
      ${intro('Meus animais', 'Gerencie os perfis cadastrados pela sua ONG.')}
      ${link('Novo animal', 'novo-animal', {leading: 'plus'})}
    </div>
    ${filterBar('Filtrar animais da ONG', [field('Pesquisar:search'), select('Status', ['Todos os status', ...animalStatuses])])}
    ${resultCount(entries.length, 'animal', 'animais')}
    ${table(['Nome', 'Sexo e porte', 'Status', 'Ação'], rows, 'Animais da ONG')}
    ${emptyMessage('Nenhum animal encontrado. Tente outro filtro.')}
  </div>`;
}

export function animalForm(id) {
  const dog = id ? dogs[id] : null;
  const details = group('Informações básicas', [
    field('Nome', {value: dog?.name}),
    select('Sexo', ['Selecione', 'Fêmea', 'Macho'], dog?.sex),
    field('Idade', {value: dog?.age}),
    select('Porte', ['Selecione', 'Pequeno', 'Médio', 'Grande'], dog?.size),
    field('Peso (kg)', {value: dog?.weight}),
    field('Raça', {value: dog ? 'Sem raça definida' : ''}),
    field('Data de entrada no abrigo:date', {value: dog ? '2026-05-12' : ''}),
    select('Status', animalStatuses),
  ]);
  const care = group('Saúde e comportamento', [
    select('Castrado?', ['Selecione', 'Sim', 'Não'], dog ? 'Sim' : ''),
    select('Vacinado?', ['Selecione', 'Sim', 'Não'], dog ? 'Sim' : ''),
    'Testes de doenças (resultado)', 'Doença testada e data',
    field('Temperamento', {value: dog?.temperament}),
    field('História:textarea', {value: dog?.story}),
  ]);
  const upload = `<div class="upload">
    ${dog ? photo(id, {decorative: true}) : '<span class="brand-symbol" aria-hidden="true"></span>'}
    <span><strong>Fotos do perfil</strong><small>Foto principal e outras fotos</small></span>
    <button type="button" class="button outline" data-toast="Inclusão de fotos simulada.">${icon('plus')} Adicionar fotos</button>
  </div>`;
  const destination = dog ? 'detalhes-animal' : 'animais';
  const title = dog ? 'Editar animal' : 'Cadastrar animal';
  const copy = dog ? 'Atualize o perfil de ' + dog.name + '.' : 'Veja como seria o cadastro de um perfil para adoção.';

  return `<div class="admin-form-view">
    ${back(dog ? 'Perfil de ' + dog.name : 'Voltar para meus animais', destination, id)}
    ${intro(title, copy)}
    ${note('Alterações feitas nesta demonstração são simuladas.')}
    ${form(destination, details + care + upload +
      actions(submit(dog ? 'Salvar alterações' : 'Cadastrar animal', true), link('Cancelar', destination, {id, style: 'quiet'})),
    {id, message: dog ? 'Edição simulada.' : 'Cadastro de animal simulado.'})}
  </div>`;
}

export function animalDetail(id) {
  const dog = dogs[id];
  return `<div class="admin-profile">
    ${back('Voltar para meus animais', 'animais')}
    <div class="admin-title">
      ${intro(dog.name, 'ONG ' + organization + ' · ' + animalLocation(dog))}
      ${badge('Disponível')}
    </div>
    <div class="admin-profile-layout">
      <div class="admin-profile-media">
        ${photo(id)}
        ${link('Editar perfil', 'editar-animal', {id, arrow: true})}
      </div>
      <section class="admin-panel">
        <h2>Informações do animal</h2>
        ${facts(animalFacts(dog))}
        <h2>História</h2>
        <p>${escape(dog.story)}</p>
      </section>
    </div>
    <section class="content-block">
      <div class="section-head">
        <h2>Solicitações vinculadas</h2>
        ${link('Ver todas as solicitações', 'solicitacoes', {style: 'quiet', arrow: true})}
      </div>
      ${table(['Interessado', 'Data', 'Status', 'Ação'], [[
        escape(requests[id].name), requestDate, badge(requests[id].status),
        link('Ver pedido', 'detalhe-solicitacao', {id, style: 'quiet', arrow: true}),
      ]], 'Solicitações vinculadas')}
    </section>
    ${actions('<button type="button" class="button outline" data-toast="Arquivamento simulado.">Arquivar animal</button>')}
  </div>`;
}

export function receivedRequests() {
  const ids = Object.keys(requests);
  return `<div class="admin-list">
    ${intro('Solicitações de adoção', 'Consulte os formulários dos interessados.')}
    ${filterBar('Filtrar solicitações', [
      field('Buscar interessado ou animal:search'), select('Status', ['Todos os status', ...requestStatuses]),
    ])}
    ${resultCount(ids.length, 'solicitação', 'solicitações')}
    ${table(['Interessado', 'Animal', 'Status', 'Ação'], ids.map(id => ({
      cells: requestRow(id),
      key: requests[id].name + ' ' + dogs[id].name,
      category: requests[id].status,
    })), 'Solicitações recebidas')}
    ${emptyMessage('Nenhuma solicitação encontrada. Tente outro filtro.')}
  </div>`;
}

export function requestDetail(id) {
  const {name, status} = requests[id];
  const dog = dogs[id];
  return `<div class="admin-request">
    ${back('Voltar para solicitações', 'solicitacoes')}
    <div class="admin-title">
      ${intro('Solicitação de ' + name, 'Animal: ' + dog.name + ' · Recebida em ' + requestDate)}
      ${badge(status)}
    </div>
    ${note('Dados fictícios de uma solicitação de adoção.')}
    <div class="request-detail-layout">
      <div class="request-facts">
        <section class="admin-panel">
          <h2>Dados da pessoa interessada</h2>
          ${facts([['Nome', name], ['E-mail', 'adocao@example.test'], ['Telefone', 'Número fictício'], ['Idade', '27 anos']])}
        </section>
        <section class="admin-panel">
          <h2>Endereço informado</h2>
          ${facts([['Cidade', 'Russas'], ['Estado (UF)', 'CE'], ['Bairro', 'Centro']])}
        </section>
        <section class="admin-panel">
          <h2>Motivo da adoção</h2>
          <p>Desejo oferecer um lar responsável.</p>
        </section>
      </div>
      <section class="request-review paper">
        <h2>Analisar solicitação</h2>
        ${select('Status da solicitação', requestStatuses, status)}
        ${actions('<button class="button" type="button" data-toast="Atualização de status simulada.">Salvar status</button>',
          '<button class="button outline" type="button" data-toast="Contato simulado pela demonstração.">Simular contato</button>')}
      </section>
    </div>
  </div>`;
}
