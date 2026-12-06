import { evaluateBooking } from './availabilityPolicy';
import type { Booking, CheckInput, Decision, Room } from './types';

const MINUTES_PER_DAY = 1440;

/**
 * Evaluate a candidate booking interval against the acceptance criteria.
 * Pure function: does not mutate rooms or bookings (AC5).
 */
export function checkAvailability(
  input: CheckInput,
  rooms: Room[],
  bookings: Booking[]
): Decision {
  const { roomId, start, end, currentTime } = input;

  const room = rooms.find((r) => r.id === roomId);
  const evaluation = evaluateBooking({
    start, end, now: currentTime, blocked: room?.blocked ?? false,
    bookings: bookings.filter((b) => b.roomId === roomId),
  });

  // Keep the existing message text and invalid-time precedence over unknown room.
  if (!evaluation.ok) {
    switch (evaluation.reason) {
      case 'invalid-interval':
        return fail('invalid-interval', Number.isFinite(start) && Number.isFinite(end)
          ? 'Times must fall within the same day (00:00 to 24:00).'
          : 'Please enter valid start and end times.');
      case 'invalid-bookings':
        return { ok: false, reason: 'invalid-bookings', status: 'needs_review',
          message: 'Needs data review: existing booking data is invalid.' };
      case 'reversed-interval':
        return fail('reversed-interval', 'End time must be after the start time.');
      case 'past-start':
        return fail('past-start', 'Start time must be later than the current time.');
      case 'too-long':
        return fail('too-long', 'Bookings cannot be longer than 120 minutes.');
    }
  }
  if (!room) return fail('unknown-room', 'Please select a room.');
  if (!evaluation.ok) {
    if (evaluation.reason === 'room-blocked') {
      return fail('room-blocked', `${room.name} is currently blocked and cannot be booked.`);
    }
    if (evaluation.reason === 'overlap') {
      return fail('overlap', `Overlaps an existing booking (${fmt(evaluation.booking.start)}–${fmt(evaluation.booking.end)}).`);
    }
  }

  return { ok: true, message: `${room.name} is available from ${fmt(start)} to ${fmt(end)}.` };
}

function fail(reason: string, message: string): Decision {
  return { ok: false, reason, message };
}

/** minutes (0..1440) -> "HH:MM" */
export function fmt(minutes: number): string {
  const m = Math.max(0, Math.min(MINUTES_PER_DAY, Math.round(minutes)));
  const h = Math.floor(m / 60) % 24;
  const mm = m % 60;
  return `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

/** "HH:MM" -> minutes, or NaN */
export function parseTime(value: string): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return NaN;
  const h = Number(match[1]);
  const mm = Number(match[2]);
  if (h < 0 || h > 23 || mm < 0 || mm > 59) return NaN;
  return h * 60 + mm;
}
