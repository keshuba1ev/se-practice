import { describe, expect, it } from 'vitest';
import { checkCampusAvailability, CONTRACT_BOOKINGS } from './campusAvailability';
const input = { start: '11:30', durationMinutes: 60, roomBlocked: 'no', now: '09:00' };
const cases = [
  ['T1', '11:30', 60, 'no', 'available'],
  ['T2', '10:30', 60, 'no', 'overlap'],
  ['T3', '11:30', 60, 'yes', 'room_blocked'],
  ['T4', '11:30', 0, 'no', 'invalid_time'],
  ['T5', '11:30', 121, 'no', 'too_long'],
  ['T6', '08:00', 30, 'no', 'past_time'],
  ['T7', '13:00', 60, 'no', 'available'],
] as const;
describe('fixed common contract', () => {
  for (const [id, start, durationMinutes, roomBlocked, reasonCode] of cases) {
    it(`${id}: ${reasonCode}`, () => {
      const result = checkCampusAvailability({ ...input, start, durationMinutes, roomBlocked });
      expect(result.reasonCode).toBe(reasonCode);
      expect(result.isAvailable).toBe(reasonCode === 'available');
      expect(result.message.length).toBeGreaterThan(10);
    });
  }
  it('T8: unchanged bookings after T1–T7', () => {
    const before = JSON.stringify(CONTRACT_BOOKINGS);
    for (const [, start, durationMinutes, roomBlocked] of cases) checkCampusAvailability({ ...input, start, durationMinutes, roomBlocked });
    expect(JSON.stringify(CONTRACT_BOOKINGS)).toBe(before);
    expect(CONTRACT_BOOKINGS).toEqual([{ id: 'B1', start: 600, end: 660 }, { id: 'B2', start: 840, end: 900 }]);
    expect(Object.isFrozen(CONTRACT_BOOKINGS[0])).toBe(true);
  });
});
describe('SC6: validation and rule order', () => {
  for (const durationMinutes of ['abc', '-5', '<img src=x onerror=alert(1)>', '', '1.5', 1.5, NaN, Infinity, null]) {
    it(`SC6: rejects duration ${String(durationMinutes)}`, () => expect(checkCampusAvailability({ ...input, durationMinutes }).reasonCode).toBe('invalid_time'));
  }
  it('SC6: rejects a malformed clock', () => expect(checkCampusAvailability({ ...input, start: '25:00' }).reasonCode).toBe('invalid_time'));
  it('SC2: rejects crossing midnight before too_long', () => expect(checkCampusAvailability({ ...input, start: '23:30', durationMinutes: 121 }).reasonCode).toBe('invalid_time'));
  it('SC1: equal now is past_time before blocked', () => expect(checkCampusAvailability({ ...input, start: '09:00', roomBlocked: 'yes' }).reasonCode).toBe('past_time'));
  it('SC2: too_long precedes blocked', () => expect(checkCampusAvailability({ ...input, durationMinutes: 121, roomBlocked: 'yes' }).reasonCode).toBe('too_long'));
  it('SC6: rejects unknown blocked value', () => expect(checkCampusAvailability({ ...input, roomBlocked: 'maybe' }).reasonCode).toBe('invalid_time'));
});
