const {chromium}=require('/tmp/visual/node_modules/playwright');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch();const results={};const failures=[];
 const cases=[['C1','11:30','0','no','invalid_time'],['C2','11:30','120','no','available'],['C3','11:30','121','no','too_long'],['C4','10:30','60','no','overlap'],['C5','11:30','60','yes','room_blocked'],['C6','13:00','60','no','available']];
 for(const [phase,port] of [['before',4177],['after',4178]]){
  const page=await browser.newPage({viewport:{width:1080,height:1040}});const pageErrors=[];page.on('pageerror',e=>pageErrors.push(e.message));await page.goto(`http://127.0.0.1:${port}`);const bookings=await page.getByTestId('bookings').innerText();results[phase]=[];
  for(const [id,start,duration,blocked,expected] of cases){await page.getByLabel('Start time',{exact:true}).fill(start);await page.getByLabel('Duration (minutes)',{exact:true}).fill(duration);await page.getByLabel('Current time',{exact:true}).fill('09:00');await page.getByLabel('Room blocked',{exact:true}).selectOption(blocked);await page.getByRole('button',{name:'Check availability'}).click();const reasonCode=await page.getByTestId('reasonCode').innerText();const message=await page.getByTestId('message').innerText();const available=await page.getByTestId('isAvailable').innerText();results[phase].push({id,reasonCode,message,isAvailable:available});if(reasonCode!==expected||available!==String(expected==='available'))failures.push(`${phase}-${id}`);if(id==='C3'){await page.screenshot({path:`week-13/evidence/${phase}.png`,fullPage:true});if(phase==='after'&&message!=='121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less.')failures.push('C3-message');}}
  const unchanged=bookings===await page.getByTestId('bookings').innerText();results[phase].push({id:'C7',reasonCode:unchanged?'unchanged':'changed',message:await page.getByTestId('bookings').innerText()});if(!unchanged||pageErrors.length)failures.push(`${phase}-bookings-or-errors`);await page.close();
 }
 for(let i=0;i<7;i++){if(results.before[i].reasonCode!==results.after[i].reasonCode)failures.push(`decision-changed-${i}`);if(i!==2&&results.before[i].message!==results.after[i].message)failures.push(`message-changed-${i}`);}
 fs.writeFileSync('week-13/evidence/browser-cases.json',JSON.stringify({results,failures},null,2)+'\n');console.log(JSON.stringify({results,failures},null,2));await browser.close();if(failures.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
