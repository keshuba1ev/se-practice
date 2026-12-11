import { quote } from './quote.js';

/** Fail visibly when required markup is incomplete; do not attach a broken handler. */
export function mount(doc) {
  const form = doc.querySelector('form');
  let result = doc.querySelector('#result');
  const fields = ['requestedSeats', 'capacity', 'reserved'];
  if (!form || !result || fields.some(name => !form.elements.namedItem(name))) {
    if (!result) {
      result = doc.createElement('p');
      result.id = 'result';
      result.setAttribute('role', 'alert');
      (doc.querySelector('main') ?? doc.body).append(result);
    }
    result.textContent = 'Quote unavailable: interface incomplete.';
    return false;
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const answer = quote(Object.fromEntries(data));
    result.textContent = `${answer.status} | ${answer.canReserve} | ${answer.remainingSeats ?? 'null'} | ${answer.message}`;
  });
  return true;
}
if (typeof document !== 'undefined') mount(document);
