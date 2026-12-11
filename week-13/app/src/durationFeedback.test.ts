import { expect, it } from 'vitest';
import { checkCampusAvailability, CONTRACT_BOOKINGS } from './campusAvailability';
const input={start:'11:30',durationMinutes:121,roomBlocked:'no',now:'09:00'};
it('C3: 121 minutes is too_long and explains 120, entered duration and next action',()=>{
 const before=JSON.stringify(CONTRACT_BOOKINGS);
 const result=checkCampusAvailability(input);
 expect(result.reasonCode).toBe('too_long');
 expect(result.isAvailable).toBe(false);
 expect(result.message).toBe('121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less.');
 expect(JSON.stringify(CONTRACT_BOOKINGS)).toBe(before);
});
it('C2: duration 120 remains available',()=>{
 expect(checkCampusAvailability({...input,durationMinutes:120}).reasonCode).toBe('available');
});
it('C3: feedback reflects another valid over-limit duration',()=>{
 expect(checkCampusAvailability({...input,durationMinutes:122}).message).toBe('122 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less.');
});
