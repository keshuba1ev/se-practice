export interface BookingInterval {
  start: number;
  end: number;
}

export interface BookingRequest {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: readonly BookingInterval[];
}

export type AvailabilityEvaluation =
  | { ok: true }
  | { ok: false; reason: 'invalid-interval' | 'reversed-interval' | 'past-start' | 'too-long' | 'room-blocked' }
  | { ok: false; reason: 'overlap'; booking: BookingInterval }
  | { ok: false; reason: 'invalid-bookings'; status: 'needs_review' };

/** Single pure rule owner; adapters keep their existing public return shapes. */
export function evaluateBooking({ start, end, now, blocked, bookings }: BookingRequest): AvailabilityEvaluation {
  if (!Number.isFinite(start) || !Number.isFinite(end) || !Number.isFinite(now)) return { ok: false, reason: 'invalid-interval' };
  if (start < 0 || end > 1440 || now < 0 || now >= 1440) return { ok: false, reason: 'invalid-interval' };
  if (start >= end) return { ok: false, reason: 'reversed-interval' };
  if (start <= now) return { ok: false, reason: 'past-start' };
  if (end - start > 120) return { ok: false, reason: 'too-long' };
  if (blocked) return { ok: false, reason: 'room-blocked' };
  // Reject corrupt schedule data before selecting any overlap; never silently skip or repair it.
  if (bookings.some(booking => !Number.isFinite(booking.start) || !Number.isFinite(booking.end)
    || booking.start < 0 || booking.end > 1440 || booking.start >= booking.end)) {
    return { ok: false, reason: 'invalid-bookings', status: 'needs_review' };
  }
  for (const booking of bookings) {
    if (start < booking.end && booking.start < end) return { ok: false, reason: 'overlap', booking };
  }
  return { ok: true };
}
