import { availabilityReason, type AvailabilityReason } from './booking';
import { validateInput, type FormInput } from './validation';

export const ROOM_LABEL = 'Room A-101';
export const CONTRACT_BOOKINGS = Object.freeze([
  Object.freeze({ id: 'B1', start: 600, end: 660 }),
  Object.freeze({ id: 'B2', start: 840, end: 900 }),
]);
const MESSAGES: Record<AvailabilityReason, string> = {
  available: 'Available: this interval does not overlap a booking.',
  invalid_time: 'Enter valid HH:MM clocks and a positive whole duration within this day; choose yes or no for blocked.',
  past_time: 'Unavailable: start must be later than the current time.',
  too_long: 'Unavailable: duration must not exceed 120 minutes.',
  room_blocked: 'Unavailable: this room is blocked.',
  overlap: 'Unavailable: this interval overlaps an existing booking.',
};
export interface AvailabilityOutput { isAvailable: boolean; reasonCode: AvailabilityReason; message: string }
/** Adapter owns input shape; the unchanged Week 10/11 policy owns the booking decision. */
export function checkCampusAvailability(input: FormInput): AvailabilityOutput {
  const valid = validateInput(input);
  const reasonCode = valid ? availabilityReason({ ...valid, bookings: CONTRACT_BOOKINGS }) : 'invalid_time';
  return { isAvailable: reasonCode === 'available', reasonCode, message: reasonCode === 'too_long' && valid
    ? `${valid.end - valid.start} minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less.`
    : MESSAGES[reasonCode] };
}
