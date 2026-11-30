import {addressFields, passwordFields, personalFields} from '../demo-data.js';
import {actions, back, form, group, intro, link, note, submit} from '../ui.js';

export function landing() {
  return `<section class="home-hero paper" aria-labelledby="home-title">
    <div class="wrap home-inner">
      <div class="home-copy">
        <div class="home-lead">
          <h1 id="home-title" tabindex="-1"><span>Um novo lar</span> <span>começa aqui.</span></h1>
          <p>Conheça cães à procura de um lar ou explore como uma ONG acompanha adoções.</p>
        </div>
        ${actions(link('Explorar animais', 'explorar', {style: 'warm', arrow: true}),
          link('Abrir painel da ONG', 'painel', {style: 'outline light'}))}
        <p class="home-caption">Demonstração com dados fictícios.</p>
      </div>
    </div>
    <div class="home-art" aria-hidden="true">
      <img class="home-heart" src="assets/mark-loop.png" width="535" height="540" alt="">
      <span class="home-squiggle"></span>
      <img class="home-dog" src="assets/login-dog.webp" width="978" height="1050" alt="" fetchpriority="high">
    </div>
    <span class="home-star" aria-hidden="true"></span>
  </section>`;
}

export function accountType() {
  return `<section class="wrap account-view">
    ${intro('Como você quer participar?', 'Escolha um perfil para começar.', 'display-heading')}
    <div class="choices">
      <article class="choice choice-adoption paper">
        <span class="choice-shape" aria-hidden="true"></span>
        <div>
          <h2>Quero adotar</h2>
          <p>Encontre animais disponíveis e acompanhe seus pedidos de adoção.</p>
          ${link('Criar conta como usuário', 'cadastro-usuario', {arrow: true})}
        </div>
      </article>
      <article class="choice choice-org paper">
        <span class="choice-shape" aria-hidden="true"></span>
        <div>
          <h2>Represento uma ONG</h2>
          <p>Gerencie os perfis dos animais e acompanhe as solicitações de adoção.</p>
          ${link('Criar conta como ONG', 'cadastro-ong', {arrow: true})}
        </div>
      </article>
    </div>
  </section>`;
}

export function registration(isOrg) {
  const groups = isOrg
    ? group('Dados da organização', ['Nome da ONG', 'Nome do responsável', 'E-mail:email', 'Telefone:tel', 'Cidade', 'Estado (UF)', 'Descrição da ONG:textarea'])
    : group('Dados pessoais', personalFields) + group('Endereço', addressFields);
  const title = isOrg ? 'Cadastre sua ONG' : 'Crie sua conta';
  const copy = isOrg ? 'Veja como cadastrar a organização que cuida dos animais.' : 'Veja como criar um perfil para acompanhar suas adoções.';
  const destination = isOrg ? 'painel' : 'explorar';
  const submitText = isOrg ? 'Simular cadastro da ONG' : 'Simular criação da conta';

  return `<div class="wrap registration ${isOrg ? 'registration-org' : ''}">
    <div class="registration-aside">
      ${back('Tipos de conta', 'tipo-de-conta')}
      ${intro(title, copy)}
      <div class="registration-shape paper" aria-hidden="true"><span class="brand-symbol"></span></div>
    </div>
    <div class="registration-content">
      ${note('Use dados fictícios. O cadastro é apenas uma simulação.')}
      ${form(destination, groups + group('Acesso', passwordFields) +
        actions(submit(submitText, true), link('Cancelar', 'tipo-de-conta', {style: 'quiet'})),
      {message: 'Cadastro simulado.'})}
    </div>
  </div>`;
}
