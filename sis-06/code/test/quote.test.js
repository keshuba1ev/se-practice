import test from 'node:test';
import assert from 'node:assert/strict';
import { quote } from '../src/quote.js';
const cases = [
 ['T1 normal','2','20','15','eligible',true,3,'Seats can be requested.'],
 ['T2 boundary minimum','1','20','19','eligible',true,0,'Seats can be requested.'],
 ['T3 boundary maximum','4','20','16','eligible',true,0,'Seats can be requested.'],
 ['T4 boundary insufficient','4','20','18','insufficient',false,2,'Not enough seats.'],
 ['T5 invalid zero','0','20','15','invalid_request',false,5,'Request must be 1 to 4 whole seats.'],
 ['T6 invalid fractional','1.5','20','15','invalid_request',false,5,'Request must be 1 to 4 whole seats.'],
 ['T8 error corrupted catalog','2','20','21','data_error',false,null,'Check event data.'],
];
for (const [title,requestedSeats,capacity,reserved,status,canReserve,remainingSeats,message] of cases) {
 test(title,()=>assert.deepEqual(quote({requestedSeats,capacity,reserved}),{status,canReserve,remainingSeats,message}));
}
test('T7 repeated quote leaves catalog and request unchanged',()=>{
 const input=Object.freeze({requestedSeats:'2',capacity:'20',reserved:'15'});
 assert.deepEqual(quote(input),quote(input));
 assert.deepEqual(input,{requestedSeats:'2',capacity:'20',reserved:'15'});
 assert.equal(quote(input).remainingSeats,3);
});
for (const requestedSeats of ['', ' 2', '2 ', '+2', '-1', '2e0', '<script>alert(1)</script>', '9'.repeat(10000)]) {
 test(`invalid lexical request ${JSON.stringify(requestedSeats.slice(0,25))}`,()=>assert.equal(quote({requestedSeats,capacity:'20',reserved:'15'}).status,'invalid_request'));
}
for (const capacity of ['', '-1', '201', 'Infinity', 'NaN']) {
 test(`invalid catalog capacity ${JSON.stringify(capacity)}`,()=>assert.equal(quote({requestedSeats:'2',capacity,reserved:'0'}).status,'data_error'));
}
test('data error has priority over an invalid request',()=>assert.equal(quote({requestedSeats:'0',capacity:'20',reserved:'21'}).status,'data_error'));
test('zero capacity is valid but insufficient',()=>assert.equal(quote({requestedSeats:'1',capacity:'0',reserved:'0'}).status,'insufficient'));
test('leading zero text follows the common contract',()=>assert.equal(quote({requestedSeats:'002',capacity:'020',reserved:'015'}).remainingSeats,3));
