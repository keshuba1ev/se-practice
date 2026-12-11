import { quote } from './quote.js';
const form = document.querySelector('form');
const result = document.querySelector('#result');
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const answer = quote(Object.fromEntries(data));
  result.textContent = `${answer.status} | ${answer.canReserve} | ${answer.remainingSeats ?? 'null'} | ${answer.message}`;
});
