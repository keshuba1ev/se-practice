export interface FormInput {
  start: unknown;
  durationMinutes: unknown;
  roomBlocked: unknown;
  now: unknown;
}
export interface ValidInput { start: number; end: number; now: number; blocked: boolean }

/** Strict clock parsing: no Date, timezone, coercion or HTML interpretation. */
export function clockMinutes(value: unknown): number | null {
  if (typeof value !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return null;
  return Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
}

export function validateInput(input: FormInput): ValidInput | null {
  const start = clockMinutes(input.start);
  const now = clockMinutes(input.now);
  const raw = input.durationMinutes;
  if (typeof raw !== 'number' && (typeof raw !== 'string' || !/^\d+$/.test(raw))) return null;
  const duration = Number(raw);
  if (start === null || now === null || !Number.isSafeInteger(duration) || duration <= 0 || start + duration > 1440) return null;
  if (input.roomBlocked !== 'yes' && input.roomBlocked !== 'no') return null;
  return { start, end: start + duration, now, blocked: input.roomBlocked === 'yes' };
}
