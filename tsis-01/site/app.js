import { content } from './content.js?v=education5';
const query = document.querySelector('#project-query');
const form = document.querySelector('#search-form');
const error = document.querySelector('#search-error');
const count = document.querySelector('#result-count');
const cards = [...document.querySelectorAll('[data-project]')];
const requested = new URL(location.href).searchParams.get('lang');
let locale = Object.hasOwn(content, requested) ? requested : 'en';

function filterProjects() {
  const raw = query.value;
  const hasValidationError = [...raw].length > 60;
  query.setAttribute('aria-invalid', String(hasValidationError));
  error.textContent = hasValidationError ? content[locale].searchError : '';
  const needle = raw.trim().toLocaleLowerCase(locale);
  let visible = 0;
  for (const card of cards) {
    const matches = hasValidationError || card.textContent.toLocaleLowerCase(locale).includes(needle);
    card.hidden = !matches;
    if (matches) visible++;
  }
  count.textContent = content[locale].resultCount.replace('{count}', String(visible));
}

function setLocale(next) {
  if (!Object.hasOwn(content, next)) return;
  locale = next;
  const text = content[locale];
  document.documentElement.lang = locale;
  document.title = text.title;
  document.querySelector('meta[name="description"]').content = text.description;
  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.textContent = text[element.dataset.i18n];
  }
  for (const image of document.querySelectorAll("[data-i18n-alt]")) {
    image.alt = text[image.dataset.i18nAlt];
  }
  query.placeholder = text.searchPlaceholder;
  document.querySelector('.languages').setAttribute('aria-label', text.language);
  document.querySelector('nav').setAttribute('aria-label', `${text.navAbout} · ${text.navProjects} · ${text.navLearning} · ${text.navContact}`);
  for (const button of document.querySelectorAll('[data-lang]')) {
    button.setAttribute('aria-pressed', String(button.dataset.lang === locale));
  }
  const url = new URL(location.href);
  url.searchParams.set('lang', locale);
  history.replaceState(null, '', url);
  filterProjects();
}
for (const button of document.querySelectorAll('[data-lang]')) {
  button.addEventListener('click', () => setLocale(button.dataset.lang));
}
form.addEventListener('submit', event => {
  event.preventDefault();
  filterProjects();
});
form.addEventListener('reset', event => {
  event.preventDefault();
  query.value = '';
  filterProjects();
  query.focus();
});
setLocale(locale);
for (const control of form.querySelectorAll("input, button")) control.disabled = false;
