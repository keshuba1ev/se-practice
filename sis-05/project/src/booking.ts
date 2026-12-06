import { evaluateBooking, type BookingRequest } from './lib/availabilityPolicy';
export type { BookingInterval, BookingRequest } from './lib/availabilityPolicy';

/** Preserved public boolean API; all rules live in the shared pure policy. */
export function canBook(request: BookingRequest): boolean {
  return evaluateBooking(request).ok;
}

export type AvailabilityReason = 'available' | 'invalid_time' | 'past_time' | 'too_long' | 'room_blocked' | 'overlap';

/** Reason from the same deterministic policy, never from the explanation adapter. */
export function availabilityReason(request: BookingRequest): AvailabilityReason {
  const result = evaluateBooking(request);
  if (result.ok) return 'available';
  switch (result.reason) {
    case 'invalid-interval':
    case 'invalid-bookings':
    case 'reversed-interval': return 'invalid_time';
    case 'past-start': return 'past_time';
    case 'too-long': return 'too_long';
    case 'room-blocked': return 'room_blocked';
    case 'overlap': return 'overlap';
  }
}
