import { describe, expect, it } from 'vitest';
import { availabilityReason, canBook } from './booking';
import { evaluateBooking } from './lib/availabilityPolicy';
import { checkAvailability } from './lib/availability';
const base = { start: 690, end: 750, now: 540, blocked: false, bookings: [] };
describe('R1 current-time boundary', () => {
  for (const now of [NaN, Infinity, -Infinity, -1, 1440]) {
    it(`R1 rejects invalid now=${String(now)} through both numeric APIs`, () => {
      expect(evaluateBooking({ ...base, now })).toEqual({ ok: false, reason: 'invalid-interval' });
      expect(canBook({ ...base, now })).toBe(false);
      expect(availabilityReason({ ...base, now })).toBe('invalid_time');
    });
  }
  it('R1 legacy adapter cannot return available for unknown current time', () => {
    const result = checkAvailability({ roomId: 'r1', start: 690, end: 750, currentTime: NaN },
      [{ id: 'r1', name: 'Room A-101', building: 'Fictional', capacity: 40, blocked: false }], []);
    expect(result.ok).toBe(false);
  });
  it('R1 preserves valid midnight and fractional numeric contract', () => {
    expect(canBook({ ...base, now: 0 })).toBe(true);
    expect(canBook({ ...base, now: 540.5 })).toBe(true);
  });
});
