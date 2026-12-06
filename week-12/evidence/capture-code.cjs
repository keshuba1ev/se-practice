// CI-only visual evidence. Playwright is installed outside the app.
const { chromium, expect } = require('/tmp/visual/node_modules/playwright/test');
const fs = require('fs');
(async () => {
  for (let i = 0; i < 100; i++) {
    try { if ((await fetch('http://127.0.0.1:4173')).ok) break; } catch { /* preview starting */ }
    await new Promise(r => setTimeout(r, 100));
  }
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1365, height: 1000 } });
  const errors = [], dialogs = [], requests = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('dialog', async d => { dialogs.push(d.message()); await d.dismiss(); });
  page.on('request', r => requests.push(r.url()));
  await page.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' });
  const before = await page.getByTestId('bookings').innerText();
  const cases = JSON.parse(fs.readFileSync('week-12/evidence/contract-tests.json', 'utf8'));
  const observations = [];
  for (const c of cases.filter(c => c.id !== 'T8')) {
    await page.getByLabel('Start time', { exact: true }).fill(c.input.start);
    await page.getByLabel('Duration (minutes)', { exact: true }).fill(String(c.input.durationMinutes));
    await page.getByLabel('Current time', { exact: true }).fill(c.input.now);
    await page.getByLabel('Room blocked', { exact: true }).selectOption(c.input.roomBlocked);
    await page.getByRole('button', { name: 'Check availability' }).click();
    const observed = { isAvailable: (await page.getByTestId('isAvailable').innerText()) === 'true', reasonCode: await page.getByTestId('reasonCode').innerText(), message: await page.getByTestId('message').innerText() };
    if (observed.reasonCode !== c.expected.reasonCode || observed.isAvailable !== c.expected.isAvailable) throw Error(c.id + ' failed: ' + JSON.stringify(observed));
    observations.push({ id: c.id, input: c.input, expected: c.expected, observed, verdict: 'PASS' });
  }
  const after = await page.getByTestId('bookings').innerText();
  if (before !== after) throw Error('T8 bookings changed');
  observations.push({ id: 'T8', before, after, verdict: 'PASS' });
  const hostile = [];
  for (const value of ['abc', '-5', '<img src=x onerror=alert(1)>']) {
    await page.getByLabel('Duration (minutes)', { exact: true }).fill(value);
    await page.getByRole('button', { name: 'Check availability' }).click();
    const reason = await page.getByTestId('reasonCode').innerText();
    if (reason !== 'invalid_time' || dialogs.length || await page.locator('img').count()) throw Error('Hostile input failed');
    hostile.push({ value, reason, dialogs: dialogs.length, injectedImages: await page.locator('img').count() });
  }
  await page.getByLabel('Start time', { exact: true }).fill('11:30');
  await page.getByLabel('Duration (minutes)', { exact: true }).fill('60');
  await page.getByRole('button', { name: 'Check availability' }).click();
  await page.screenshot({ path: 'week-12/evidence/code-desktop.png', fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw Error('Narrow horizontal overflow');
  await page.screenshot({ path: 'week-12/evidence/code-narrow.png', fullPage: true });
  if (errors.length) throw Error(errors.join('\n'));
  if (requests.some(u => !u.startsWith('http://127.0.0.1:4173/'))) throw Error('Unexpected external request');
  fs.writeFileSync('week-12/evidence/code-runtime.json', JSON.stringify({ commit: process.env.GITHUB_SHA, utc: new Date().toISOString(), browser: browser.version(), observations, hostile, requests, errors, dialogs }, null, 2));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
