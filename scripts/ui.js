import {dogs} from './demo-data.js';

const escapedCharacters = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'};
export function escape(value) {
  return String(value).replace(/[&<>"']/g, character => escapedCharacters[character]);
}

const icons = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back: '<path d="M20 12H5m6-6-6 6 6 6"/>',
  map: '<path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/>',
  exit: '<path d="M10 19H5V5h5m-1 7h11m-4-4 4 4-4 4"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  animal: '<path d="m6.5 10-2-4a1 1 0 0 1 1.5-1.3l4 2.6a9 9 0 0 1 4 0l4-2.6a1 1 0 0 1 1.5 1.3l-2 4M6.5 10C5 12 5 13.5 5 15c0 3 3 4.5 7 4.5s7-1.5 7-4.5c0-1.5 0-3-1.5-5M9 13h.1m5.8 0h.1M11 16h2"/>',
  records: '<rect x="6" y="4" width="12" height="16" rx="2"/><path d="M9 9h6m-6 4h6m-6 4h3"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
};

export function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
}

export function href(page, id) {
  return `#/${page}${id ? '/' + id : ''}`;
}

export function link(label, page, {id, style = '', arrow = false, leading} = {}) {
  return `<a class="button ${style}" href="${href(page, id)}">${leading ? icon(leading) : ''}${escape(label)}${arrow ? icon('arrow') : ''}</a>`;
}

export function back(label, page, id) {
  return `<a class="back-link" href="${href(page, id)}">${icon('back')}${escape(label)}</a>`;
}

export function intro(title, copy = '', className = '') {
  return `<div class="intro ${className}"><h1 tabindex="-1">${escape(title)}</h1>${copy ? `<p>${escape(copy)}</p>` : ''}</div>`;
}

export function actions(...items) {
  return `<div class="actions">${items.join('')}</div>`;
}

export function submit(label, withArrow = false) {
  return `<button class="button" type="submit">${escape(label)}${withArrow ? icon('arrow') : ''}</button>`;
}

export function badge(label) {
  return `<span class="badge" data-status="${escape(label)}">${escape(label)}</span>`;
}

export function note(text) {
  return `<p class="note">${escape(text)}</p>`;
}

export function facts(items) {
  return `<dl class="facts">${items.map(([label, value]) =>
    `<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>`;
}

export function photo(id, {className = '', decorative = false} = {}) {
  const width = id === 'mel' ? 1250 : 937;
  const height = id === 'mel' ? 833 : 1250;
  return `<img class="pet-photo pet-${id} ${className}" src="assets/${id}.webp" width="${width}" height="${height}"
    alt="${decorative ? '' : escape(dogs[id].name + ', cão do perfil fictício')}">`;
}

function labelField(label, control) {
  return `<label class="field"><span>${escape(label)}</span>${control}</label>`;
}

export function field(spec, {value = '', placeholder = ''} = {}) {
  const [label, type = 'text'] = spec.split(':');
  const inputHint = label === 'CEP' ? ' inputmode="numeric"' : '';
  const autocomplete = type === 'password' ? 'new-password' : 'off';
  const hint = placeholder ? ` placeholder="${escape(placeholder)}"` : '';
  if (type === 'textarea') {
    return labelField(label, `<textarea rows="4" autocomplete="off" aria-label="${escape(label)}"${hint}>${escape(value)}</textarea>`);
  }
  return labelField(label, `<input type="${type}" value="${escape(value)}" autocomplete="${autocomplete}"
    aria-label="${escape(label)}"${inputHint}${hint}${type === 'number' ? ' min="0"' : ''}>`);
}

export function select(label, values, selected) {
  const options = values.map(value => `<option${value === selected ? ' selected' : ''}>${escape(value)}</option>`).join('');
  return labelField(label, `<select aria-label="${escape(label)}">${options}</select>`);
}

export function group(heading, fields) {
  return `<fieldset class="field-group"><legend>${escape(heading)}</legend><div class="form-grid">${
    fields.map(item => item.startsWith('<label') ? item : field(item)).join('')
  }</div></fieldset>`;
}

export function form(destination, content, {id, message} = {}) {
  return `<form class="demo-form" autocomplete="off" data-go="${href(destination, id)}"${
    message ? ` data-message="${escape(message)}"` : ''
  }>${content}</form>`;
}

export function filterBar(label, controls, className = '') {
  return `<div class="filters ${className}" data-filters role="search" aria-label="${escape(label)}">
    ${controls.join('')}
    <button class="button quiet clear-filters" type="button" data-clear-filters hidden>Limpar filtros</button>
  </div>`;
}

export function resultCount(length, singular, plural) {
  return `<p class="result-count" aria-live="polite" data-count data-singular="${escape(singular)}" data-plural="${escape(plural)}">${
    length
  } ${escape(length === 1 ? singular : plural)}</p>`;
}

export function emptyMessage(text) {
  return `<div class="empty-state" data-empty hidden>${icon('search')}<p>${escape(text)}</p></div>`;
}

export function table(headers, rows, label) {
  const header = headers.map(item => `<th scope="col" role="columnheader">${escape(item)}</th>`).join('');
  const body = rows.map(row => {
    const {cells = row, key, category} = row;
    const attributes = key ? ` data-filter-row data-search="${escape(key)}" data-category="${escape(category)}"` : '';
    return `<tr role="row"${attributes}>${cells.map((item, index) =>
      `<td role="cell"><span class="cell-label" aria-hidden="true">${escape(headers[index])}</span><div class="cell-content">${item}</div></td>`
    ).join('')}</tr>`;
  }).join('');
  return `<div class="table-wrap"><table role="table" aria-label="${escape(label)}">
    <thead role="rowgroup"><tr role="row">${header}</tr></thead><tbody role="rowgroup">${body}</tbody>
  </table></div>`;
}
