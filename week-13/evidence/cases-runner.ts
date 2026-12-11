// Reproduction: copy to app/src/week13-cases.temp.test.ts, run npm test, remove temporary copy.
import { expect, it } from 'vitest';
import { checkCampusAvailability, CONTRACT_BOOKINGS } from './campusAvailability';
const base={start:'11:30',durationMinutes:60,roomBlocked:'no',now:'09:00'};
const cases=[['C1','11:30',0,'no','invalid_time'],['C2','11:30',120,'no','available'],['C3','11:30',121,'no','too_long'],['C4','10:30',60,'no','overlap'],['C5','11:30',60,'yes','room_blocked'],['C6','13:00',60,'no','available']] as const;
it('C1–C7 fixed dataset observation',()=>{
 const before=JSON.stringify(CONTRACT_BOOKINGS);
 for(const [id,start,durationMinutes,roomBlocked,expected] of cases){const result=checkCampusAvailability({...base,start,durationMinutes,roomBlocked});console.log(JSON.stringify({id,...result}));expect(result.reasonCode).toBe(expected);expect(result.isAvailable).toBe(expected==='available');}
 expect(JSON.stringify(CONTRACT_BOOKINGS)).toBe(before);console.log(JSON.stringify({id:'C7',reasonCode:'unchanged',message:JSON.stringify(CONTRACT_BOOKINGS)}));
});
