/** Strict text contract shared by the form and the spreadsheet. */
export function decimal(value, max) {
  if (typeof value !== 'string' || !/^[0-9]{1,3}$/.test(value)) return null;
  const parsed = Number(value);
  return parsed <= max ? parsed : null;
}
export function validate(input) {
  const capacity = decimal(input?.capacity, 200);
  const reserved = decimal(input?.reserved, 200);
  if (capacity === null || reserved === null || reserved > capacity) {
    return { status: 'data_error', free: null, request: null };
  }
  const free = capacity - reserved;
  const request = decimal(input?.requestedSeats, 4);
  if (request === null || request < 1) return { status: 'invalid_request', free, request: null };
  return { status: 'valid', free, request };
}
