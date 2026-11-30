import {addressFields, animalFacts, animalLocation, dogs, organization, personalFields, requestDate} from '../demo-data.js';
import {actions, back, badge, emptyMessage, escape, facts, field, filterBar, form, group, href, icon, intro, link, note, photo, resultCount, select, submit} from '../ui.js';

export function catalog() {
  const allDogs = Object.entries(dogs);
  return `<div class="wrap catalog">
    <section class="catalog-banner paper">
      ${intro('Encontre seu novo companheiro', 'Conheça cães que esperam por um lar.', 'display-heading')}
      <div class="catalog-mark" aria-hidden="true"><span class="brand-symbol"></span></div>
    </section>
    ${filterBar('Filtrar animais', [
      field('Pesquisar por nome:search', {placeholder: 'Ex.: Mel'}),
      select('Estado', ['Todos', 'CE', 'RN']),
      select('Porte', ['Todos', 'Pequeno', 'Médio', 'Grande']),
    ], 'catalog-filters')}
    ${resultCount(allDogs.length, 'animal disponível', 'animais disponíveis')}
    <div class="pet-grid">
      ${allDogs.map(([id, dog]) => `<article class="pet-card" data-dog="${id}" data-filter-row
          data-search="${escape(dog.name)}" data-state="${dog.state}" data-category="${escape(dog.size)}">
        <a class="pet-card-media" href="${href('perfil-animal', id)}" aria-label="Ver perfil de ${escape(dog.name)} pela foto" aria-describedby="vaccine-${id}">
          ${photo(id, {decorative: true})}
          <span id="vaccine-${id}" class="pet-card-vaccine">${icon('check')} Vacinação em dia</span>
        </a>
        <div class="pet-card-copy">
          <h2>${escape(dog.name)}</h2>
          <p class="pet-location">${icon('map')} ${escape(animalLocation(dog))}</p>
          <p class="pet-card-details">${escape(dog.age)} <span>·</span> Porte ${escape(dog.size.toLowerCase())}</p>
          <div class="pet-card-action">${link('Conhecer ' + dog.name, 'perfil-animal', {id, style: 'quiet', arrow: true})}</div>
        </div>
      </article>`).join('')}
    </div>
    ${emptyMessage('Nenhum animal encontrado. Tente outro nome ou limpe os filtros.')}
  </div>`;
}

export function publicProfile(id) {
  const dog = dogs[id];
  const gallery = id === 'mel' ? `<div class="gallery" role="group" aria-label="Fotos de Mel">
    <button type="button" data-photo="mel.webp" aria-label="Mostrar a primeira foto de Mel" aria-pressed="true"><img src="assets/mel.webp" width="84" height="62" alt=""></button>
    <button type="button" data-photo="mel-2.webp" aria-label="Mostrar a segunda foto de Mel" aria-pressed="false"><img src="assets/mel-2.webp" width="84" height="62" alt=""></button>
  </div>` : '';

  return `<div class="wrap public-profile">
    ${back('Voltar ao catálogo', 'explorar')}
    <div class="profile-layout">
      <div class="profile-intro">
        ${badge('Disponível para adoção')}
        ${intro(dog.name, 'ONG ' + organization + ' · ' + animalLocation(dog), 'display-heading')}
      </div>
      <div class="profile-photo-frame">
        ${photo(id, {className: 'profile-photo'})}
        ${gallery}
      </div>
      <div class="profile-story">
        <h2>História de ${escape(dog.name)}</h2>
        <p>${escape(dog.story)}</p>
        ${actions(link('Tenho interesse em adotar', 'adocao', {id, arrow: true}))}
      </div>
    </div>
    <section class="profile-facts">
      <h2>Sobre ${escape(dog.name)}</h2>
      ${facts(animalFacts(dog))}
    </section>
  </div>`;
}

export function adoptionForm(id) {
  const dog = dogs[id];
  return `<div class="wrap adoption-view">
    ${back('Perfil de ' + dog.name, 'perfil-animal', id)}
    ${intro('Interesse em adotar ' + dog.name, 'Veja como seria uma solicitação de adoção na Ohana.')}
    <div class="adoption-layout">
      <aside class="adoption-pet paper" aria-label="Animal da solicitação">
        ${photo(id, {decorative: true})}
        <div><strong>${escape(dog.name)}</strong><span>ONG ${organization}</span>
          <span class="pet-location">${icon('map')} ${escape(animalLocation(dog))}</span>
        </div>
      </aside>
      <div class="adoption-form-content">
        ${note('Use dados fictícios. O formulário é apenas uma simulação.')}
        ${form('confirmacao', group('Dados pessoais', personalFields) + group('Endereço', addressFields) +
          group('Sobre a adoção', [
            select('Tipo de moradia', ['Selecione', 'Casa', 'Apartamento', 'Outro']),
            'Por que deseja adotar?:textarea',
          ]) + '<label class="check"><input type="checkbox"> Simular autorização de envio à ONG.</label>' +
          actions(submit('Simular envio', true), link('Cancelar', 'perfil-animal', {id, style: 'quiet'})), {id})}
      </div>
    </div>
  </div>`;
}

export function confirmation(id) {
  const dog = dogs[id];
  return `<div class="wrap confirmation-view">
    <section class="confirmation-card paper">
      <div class="confirmation-media">
        ${photo(id)}
        <div class="confirmation-seal" aria-hidden="true"><span class="brand-symbol"></span></div>
      </div>
      <div class="confirmation-copy">
        ${intro('Solicitação simulada!', 'Você demonstrou interesse em adotar ' + dog.name + ' na ONG ' + organization + '.', 'display-heading')}
        ${actions(link('Minhas solicitações', 'minhas-solicitacoes', {id, arrow: true}),
          link('Explorar outros animais', 'explorar', {style: 'quiet'}))}
      </div>
    </section>
  </div>`;
}

export function myRequests(id) {
  const dog = dogs[id];
  return `<div class="wrap requests-view">
    ${intro('Minhas solicitações', 'Veja como acompanhar um pedido de adoção.')}
    <article class="request-ticket">
      <div class="request-ticket-animal paper">
        ${photo(id, {decorative: true})}
        <div><h2>${escape(dog.name)}</h2><p>ONG ${organization}</p></div>
      </div>
      <div class="request-ticket-info">
        <div>${badge('Recebida')}<p>Exemplo enviado em ${requestDate}</p></div>
        ${link('Ver animal', 'perfil-animal', {id, style: 'outline', arrow: true})}
      </div>
    </article>
  </div>`;
}
