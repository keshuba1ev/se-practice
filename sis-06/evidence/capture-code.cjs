const {chromium}=require('/tmp/visual/node_modules/playwright');
const fs=require('node:fs');
const path=require('node:path');
(async()=>{
 const dir=__dirname;const browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:1080,height:960}});
 const failures=[],observed=[],errors=[];page.on('pageerror',e=>errors.push(e.message));
 async function submitQuote(request,capacity,reserved){
  await page.getByLabel('Requested seats',{exact:true}).fill(request);
  await page.getByLabel('Event capacity',{exact:true}).fill(capacity);
  await page.getByLabel('Already reserved',{exact:true}).fill(reserved);
  await page.getByRole('button',{name:'Calculate quote'}).click();
 }
 await page.goto('http://127.0.0.1:4176');await page.getByRole('button',{name:'Calculate quote'}).waitFor();
 const cases=[['T1','2','20','15','eligible | true | 3 | Seats can be requested.'],['T2','1','20','19','eligible | true | 0 | Seats can be requested.'],['T3','4','20','16','eligible | true | 0 | Seats can be requested.'],['T4','4','20','18','insufficient | false | 2 | Not enough seats.'],['T5','0','20','15','invalid_request | false | 5 | Request must be 1 to 4 whole seats.'],['T6','1.5','20','15','invalid_request | false | 5 | Request must be 1 to 4 whole seats.'],['T7a','2','20','15','eligible | true | 3 | Seats can be requested.'],['T7b','2','20','15','eligible | true | 3 | Seats can be requested.'],['T8','2','20','21','data_error | false | null | Check event data.']];
 for(const [id,request,capacity,reserved,expected] of cases){
  await submitQuote(request,capacity,reserved);
  const actual=await page.locator('#result').innerText();const inputs=await page.locator('input').evaluateAll(xs=>xs.map(x=>x.value));const pass=actual===expected&&JSON.stringify(inputs)===JSON.stringify([request,capacity,reserved]);observed.push({id,actual,inputs,verdict:pass?'PASS':'FAIL'});if(!pass)failures.push(id);
  if(id==='T1'||id==='T8')await page.screenshot({path:path.join(dir,`code-${id.toLowerCase()}.png`)});
 }
 await submitQuote('<img src=x onerror=alert(1)>','20','15');
 const injection={output:await page.locator('#result').innerText(),images:await page.locator('#result img').count()};if(injection.images||!injection.output.startsWith('invalid_request'))failures.push('XSS');
 await page.setViewportSize({width:390,height:844});await page.screenshot({path:path.join(dir,'code-mobile.png')});
 // Reviewer finding 4: controlled fixture of OUR page, not a scan of a vendor.
 await page.route('**/broken-form',async route=>{const html=fs.readFileSync(path.join(dir,'../code/index.html'),'utf8').replace('<form novalidate>','<section>').replace('</form>','</section>');await route.fulfill({contentType:'text/html',body:html});});
 await page.goto('http://127.0.0.1:4176/broken-form');await page.waitForLoadState('networkidle');const brokenBody=await page.locator('body').innerText();const diagnostic=brokenBody.includes('Quote unavailable: interface incomplete.');if(!diagnostic)failures.push('finding4-missing-form');
 if(errors.length)failures.push('unexpected-page-errors');
 const output={observed,injection,missingForm:{diagnostic,errors},failures};fs.writeFileSync(path.join(dir,'code-runtime.json'),JSON.stringify(output,null,2)+'\n');console.log(JSON.stringify(output,null,2));await browser.close();if(failures.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
