import test from 'node:test';
import assert from 'node:assert/strict';
import { mount } from '../src/ui.js';

test('finding 4 missing form gives a readable diagnostic rather than throwing',()=>{
 const result={textContent:''};const doc={querySelector:s=>s==='#result'?result:null};
 assert.equal(mount(doc),false);
 assert.equal(result.textContent,'Quote unavailable: interface incomplete.');
});
test('finding 4 missing result creates a visible alert',()=>{
 const added=[];const alert={setAttribute(name,value){this[name]=value;}};
 const doc={querySelector:()=>null,createElement:()=>alert,body:{append:x=>added.push(x)}};
 assert.equal(mount(doc),false);assert.equal(added.length,1);assert.equal(alert.role,'alert');
 assert.equal(alert.textContent,'Quote unavailable: interface incomplete.');
});
test('finding 4 missing input does not attach a broken submission handler',()=>{
 let attached=false;const form={elements:{namedItem:()=>null},addEventListener:()=>{attached=true;}};const result={};
 assert.equal(mount({querySelector:s=>s==='form'?form:result}),false);assert.equal(attached,false);
});
