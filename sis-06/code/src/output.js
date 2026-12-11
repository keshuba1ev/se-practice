const messages = Object.freeze({
  eligible: 'Seats can be requested.',
  insufficient: 'Not enough seats.',
  invalid_request: 'Request must be 1 to 4 whole seats.',
  data_error: 'Check event data.',
});
export function output(status, remainingSeats) {
  return { status, canReserve: status === 'eligible', remainingSeats, message: messages[status] };
}
