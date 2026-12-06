import { describe, expect, it } from 'vitest';
import { availabilityReason, canBook } from './booking';
import { checkAvailability } from './lib/availability';
import { evaluateBooking } from './lib/availabilityPolicy';
const base = { start: 690, end: 750, now: 540, blocked: false };
const badIntervals = [
  { start: NaN, end: 900 }, { start: 720, end: NaN },
  { start: -Infinity, end: 900 }, { start: 720, end: Infinity },
  { start: -1, end: 600 }, { start: 840, end: 1441 },
  { start: 800, end: 700 }, { start: 720, end: 720 },
];
describe('R2 existing-booking boundary', () => {
  for (const [index, booking] of badIntervals.entries()) {
    it(`R2 rejects corrupt interval ${index} without mutating data`, () => {
      const bookings = Object.freeze([Object.freeze(booking)]);
      const before = structuredClone(bookings);
      expect(evaluateBooking({ ...base, bookings })).toMatchObject({ ok: false, reason: 'invalid-bookings' });
      expect(canBook({ ...base, bookings })).toBe(false);
      expect(availabilityReason({ ...base, bookings })).toBe('invalid_time');
      expect(bookings).toEqual(before);
    });
  }
  it('R2 validates the entire list before choosing an overlap', () => {
    expect(evaluateBooking({ ...base, bookings: [{ start: 700, end: 730 }, { start: NaN, end: 900 }] }))
      .toMatchObject({ ok: false, reason: 'invalid-bookings' });
  });
  it('R2 legacy adapter gives clear existing-data feedback', () => {
    const result = checkAvailability({ roomId: 'r1', start: 690, end: 750, currentTime: 540 },
      [{ id: 'r1', name: 'Room A-101', building: 'Fictional', capacity: 40, blocked: false }],
      [{ id: 'B1', roomId: 'r1', start: NaN, end: 900, bookedBy: 'Fictional fixture' }]);
    expect(result).toEqual({ ok: false, reason: 'invalid-bookings', status: 'needs_review', message: 'Needs data review: existing booking data is invalid.' });
  });
  it('R2 exposes a distinct data-review state from the shared policy', () => {
    expect(evaluateBooking({ ...base, bookings: [{ start: NaN, end: 900 }] }))
      .toEqual({ ok: false, reason: 'invalid-bookings', status: 'needs_review' });
  });
  it('R2 preserves request-error and blocked-room precedence', () => {
    expect(evaluateBooking({ ...base, now: NaN, bookings: badIntervals })).toEqual({ ok: false, reason: 'invalid-interval' });
    expect(evaluateBooking({ ...base, now: 700, bookings: badIntervals })).toEqual({ ok: false, reason: 'past-start' });
    expect(evaluateBooking({ ...base, blocked: true, bookings: badIntervals })).toEqual({ ok: false, reason: 'room-blocked' });
  });
  it('R2 accepts valid day endpoints and preserves touching/overlap decisions', () => {
    expect(canBook({ ...base, bookings: [{ start: 0, end: 600 }, { start: 840, end: 1440 }] })).toBe(true);
    expect(canBook({ ...base, start: 780, end: 840, bookings: [{ start: 840, end: 900 }] })).toBe(true);
    expect(availabilityReason({ ...base, bookings: [{ start: 700, end: 720 }] })).toBe('overlap');
  });
});
