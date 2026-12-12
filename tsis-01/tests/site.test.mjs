import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const site=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../site');
const html=readFileSync(path.join(site,'index.html'),'utf8');
const js=readFileSync(path.join(site,'app.js'),'utf8');
const dictSource=readFileSync(path.join(site,'content.js'),'utf8');
const content=JSON.parse(dictSource.replace('export const content = ','').replace(/;\s*$/,''));
const source=readdirSync(site).filter(x=>/\.(html|css|js)$/.test(x)).map(x=>readFileSync(path.join(site,x),'utf8')).join('\n');
test('three dictionaries contain exactly 53 identical flat keys',()=>{assert.deepEqual(Object.keys(content).sort(),['en','kk','ru']);for(const d of Object.values(content)){assert.equal(Object.keys(d).length,53);assert.deepEqual(Object.keys(d),Object.keys(content.en));assert.ok(Object.values(d).every(v=>typeof v==='string'&&v.length));}});
test('metadata navigation buttons and validation are translated',()=>{for(const k of ['title','description','navAbout','navProjects','searchButton','resetButton','searchError']){assert.notEqual(content.en[k],content.ru[k]);assert.notEqual(content.en[k],content.kk[k]);}});
test('UTF-8 Kazakh letters survive source decoding',()=>{assert.ok(/[әғқңөұүі]/i.test(dictSource));assert.ok(!source.includes('\ufffd'));assert.match(html,/<meta charset="utf-8">/);});
test('no prohibited identifier patterns or private contact fields',()=>{assert.doesNotMatch(source,/\b\d{12}\b|\+7[\s(-]*\d|mailto:|type=["'](?:email|tel)/i);});
test('semantic landmarks skip link and explicit search label',()=>{for(const tag of ['header','nav','main','footer'])assert.match(html,new RegExp('<'+tag+'(?:\\s|>)'));assert.match(html,/href="#main"/);assert.match(html,/<label[^>]*for="project-query"/);assert.match(html,/id="project-query"/);});
test('no secret markers unsafe sinks network calls or tracking storage',()=>{assert.doesNotMatch(source,/innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\s*\(|\bfetch\s*\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|document\.cookie|(?:sk|ghp)_[A-Za-z0-9]{20}/);assert.match(js,/event\.preventDefault\(\)/);});
test('all internal anchors have targets',()=>{for(const [,id] of html.matchAll(/href="#([^"]+)"/g))assert.ok(html.includes(`id="${id}"`),id);});
test('script stylesheet and imported dictionary exist',()=>{for(const [,file] of html.matchAll(/(?:src|href)="([^"#:]+\.(?:js|css))"/g))assert.ok(existsSync(path.join(site,file)));assert.ok(existsSync(path.join(site,'content.js')));});
test('released static source remains below 150KB',()=>{assert.ok(Buffer.byteLength(source)<150000);});
test('two exact project evidence links and GitHub contact',()=>{for(const suffix of ['week-12/week-12/app','sis-06/sis-06/code'])assert.ok(html.includes('https://github.com/keshuba1ev/se-practice/tree/'+suffix));assert.ok(html.includes('href="https://github.com/keshuba1ev"'));});
test('English fallback shell and explicit no-JS explanation',()=>{assert.match(html,/<html lang="en">/);assert.ok(html.includes(content.en.intro));assert.match(html,/<noscript>/);});
test('locale allowlist hash-safe URL and Unicode validation are present',()=>{assert.match(js,/Object\.hasOwn\(content, requested\)/);assert.match(js,/new URL\(location.href\)/);assert.match(js,/\[\.\.\.raw\]\.length > 60/);assert.doesNotMatch(js,/\.hash\s*=/);});

test('search is initially disabled to prevent native GET without JavaScript',()=>{assert.match(html,/id="project-query" disabled/);assert.match(html,/data-i18n="searchButton" disabled/);assert.match(js,/control.disabled = false/);});
test('privacy supporting content is not a nested complementary landmark',()=>{assert.doesNotMatch(html,/<aside[ >]/);assert.match(html,/class="privacy-note"/);});

test("owner portrait has dimensions, local asset and translated alt",()=>{assert.ok(existsSync(path.join(site,"portrait.webp")));assert.match(html,/src="portrait.webp" width="960" height="1280" alt="[^"]+"/);for(const d of Object.values(content))assert.ok(d.educationText&&d.portraitAlt);assert.match(js,/image.alt = text/);});
