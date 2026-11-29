/** Local visual QA of the real HTTP-served production build; no connected browser/profile. */
import assert from 'node:assert/strict';
import { stripVTControlCharacters } from 'node:util';
import { createRequire } from 'node:module';
import { spawn, execFileSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
const require = createRequire(process.env.PLAYWRIGHT_PACKAGE || new URL('../app/package.json', import.meta.url));
const { chromium } = process.env.PLAYWRIGHT_PACKAGE ? require(process.env.PLAYWRIGHT_PACKAGE) : require('playwright');
const appDir = fileURLToPath(new URL('../app/', import.meta.url));
const evidenceDir = fileURLToPath(new URL('./', import.meta.url));
const origin = 'http://127.0.0.1:5184';
const viteCli = fileURLToPath(new URL('../app/node_modules/vite/bin/vite.js', import.meta.url));
const server = spawn(process.execPath, [viteCli, 'preview', '--host', '127.0.0.1', '--port', '5184', '--strictPort'], { cwd: appDir, stdio: ['ignore', 'pipe', 'pipe'] });
let serverText = '';
server.stdout.on('data', b => { serverText += stripVTControlCharacters(b.toString()); });
server.stderr.on('data', b => { serverText += stripVTControlCharacters(b.toString()); });
let browser;
const checks = [];
const pageErrors = [];
const requests = [];
const shots = [];
function ok(message) { checks.push(message); console.log('PASS', message); }
async function shot(page, name, state) {
  const path = `${evidenceDir}${name}.png`;
  await page.screenshot({ path, fullPage: true, animations: 'disabled' });
  const bytes = await readFile(path);
  const width = bytes.readUInt32BE(16), height = bytes.readUInt32BE(20);
  shots.push({ name: `${name}.png`, width, height, sha256: createHash('sha256').update(bytes).digest('hex'), state });
  console.log('CAPTURE', name, width, height);
}
function monitor(page) {
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('request', request => requests.push(request.url()));
}
async function available(page) {
  await page.getByRole('status').filter({ hasText: 'Available' }).waitFor();
}
async function unavailable(page) {
  await page.getByRole('alert').filter({ hasText: 'Unavailable' }).waitFor();
}
try {
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error(`Preview did not start: ${serverText}`)), 15000);
    server.stdout.on('data', () => { if (serverText.includes(origin)) { clearTimeout(timeout); resolve(); } });
    server.on('exit', code => { clearTimeout(timeout); reject(new Error(`Preview exited ${code}: ${serverText}`)); });
  });
  browser = await chromium.launch({ headless: true });
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 });
  const page = await desktop.newPage(); monitor(page);
  await page.goto(origin, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Athena 101/ }).click();
  await page.getByLabel(/^Start/).fill('10:00');
  await page.getByLabel(/^End/).fill('11:00');
  await page.getByLabel('Current time', { exact: true }).fill('09:00');
  await page.getByRole('button', { name: 'Check availability', exact: true }).click();
  await page.getByText('Available', { exact: true }).waitFor();
  const before = await page.getByRole('status').filter({hasText:'Athena 101 is available'}).innerText();
  await page.getByRole('button', {name:'Explain availability',exact:true}).click();
  await page.getByRole('status',{name:'Generated explanation',exact:true}).waitFor();
  assert.match(await page.getByRole('status',{name:'Generated explanation',exact:true}).innerText(),/available from 10:00 to 11:00/);
  assert.equal(await page.getByRole('status').filter({hasText:'Athena 101 is available'}).innerText(),before);
  await page.getByText('Generated explanation (mock or fallback), not a booking decision',{exact:true}).waitFor();
  ok('F1/F2/F5: real mock explanation is separate/generated and never changes the Available decision.');
  await shot(page,'explain-available',{start:'10:00',end:'11:00',currentTime:'09:00',isAvailable:true,reasonCode:'available',source:'mock'});
  await page.getByLabel(/^End/).fill('10:30');
  assert.equal(await page.getByRole('status',{name:'Generated explanation',exact:true}).count(),0);
  assert.equal(await page.getByText('Available',{exact:true}).count(),0);
  assert.equal(await page.getByRole('button',{name:'Explain availability',exact:true}).isEnabled(),false);
  ok('Edited time clears both old decision and old explanation; a new deterministic check is required. This is not a delayed-adapter race test.');
  const mobile = await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
  const phone = await mobile.newPage();monitor(phone);
  await phone.goto(origin,{waitUntil:'networkidle'});
  await phone.getByRole('button',{name:/Athena 101/}).click();
  await phone.getByLabel(/^Start/).fill('09:30');
  await phone.getByLabel(/^End/).fill('10:30');
  await phone.getByLabel('Current time',{exact:true}).fill('09:00');
  await phone.getByRole('button',{name:'Check availability',exact:true}).click();
  await phone.getByText('Unavailable',{exact:true}).waitFor();
  const beforeFallback=await phone.getByRole('alert').innerText();
  await phone.getByLabel('Simulate API failure',{exact:true}).check();
  await phone.getByRole('button',{name:'Explain availability',exact:true}).click();
  await phone.getByRole('status',{name:'Generated explanation',exact:true}).waitFor();
  assert.match(await phone.getByRole('status',{name:'Generated explanation',exact:true}).innerText(),/^Fallback:.*unavailable.*overlaps/);
  assert.equal(await phone.getByRole('alert').innerText(),beforeFallback);
  const layout=await phone.evaluate(()=>({width:innerWidth,client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
  assert.ok(layout.scroll<=layout.client);
  ok('E9/F4/F5: simulated rejection shows deterministic overlap fallback with unchanged Unavailable status at 390px and no horizontal overflow.');
  await shot(phone,'explain-fallback',{start:'09:30',end:'10:30',currentTime:'09:00',isAvailable:false,reasonCode:'overlap',source:'fallback',layout,viewport:{width:390,height:844}});
  await phone.getByRole('button',{name:'Reset',exact:true}).click();
  assert.equal(await phone.getByRole('status',{name:'Generated explanation',exact:true}).count(),0);
  assert.equal(await phone.getByRole('button',{name:'Explain availability',exact:true}).isEnabled(),false);
  ok('Reset clears explanation and disables explain until the next checked request.');
  assert.deepEqual(pageErrors,[]);assert.ok(requests.every(url=>url.startsWith(origin)));
  ok('No page errors and no external application requests.');
  await writeFile(`${evidenceDir}capture-manifest.json`,JSON.stringify({sourceCommit:process.env.GITHUB_SHA||execFileSync('git',['rev-parse','HEAD'],{cwd:appDir,encoding:'utf8'}).trim(),capturedAt:new Date().toISOString(),browser:browser.version(),checks,pageErrors,screenshots:shots},null,2)+'\n');
  console.log(`SUMMARY: ${checks.length} browser checks; ${shots.length} actual screenshots. Automated interaction; student manual testing is not claimed.`);
} finally {
  if(browser)await browser.close();
  server.kill('SIGTERM');
}
