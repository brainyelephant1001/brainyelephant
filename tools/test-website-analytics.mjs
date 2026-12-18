import vm from 'node:vm';import assert from 'node:assert/strict';import fs from 'node:fs';
const script=fs.readFileSync(new URL('../assets/be-analytics.js', import.meta.url),'utf8');const shared=new Map();
function boot(url='https://brainyelephant.com/', opts={}) {
 const els=[],requests=[],storage=opts.storage||shared,events={},cookieWrites=[];let reloads=0;
 class El {constructor(tag){this.tag=tag;this.children=[];this.events={};this.attributes={};els.push(this)} setAttribute(k,v){this.attributes[k]=v} append(x){this.children.push(x);if(x.src)requests.push(x.src)} prepend(x){this.children.unshift(x)} addEventListener(k,v){this.events[k]=v} focus(){} scrollIntoView(){} querySelector(){return {focus(){}}}}
 const document={body:new El('body'),head:new El('head'),referrer:opts.referrer||'https://example.org/search?q=personal',title:'Test page',createElement:tag=>new El(tag),addEventListener:(n,f)=>events[n]=f,get cookie(){return opts.cookies||''},set cookie(v){cookieWrites.push(v)}};
 const location=new URL(url);location.reload=()=>reloads++;
 const window={addEventListener:(k,f)=>events[k]=f}; const localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
 vm.runInNewContext(script,{document,location,window,localStorage,URL,Date,Number,JSON});const panel=els.find(e=>e.className==='be-analytics-panel'),button=els.find(e=>e.className==='be-analytics-settings');
 function choose(choice){panel.events.click({target:{closest:()=>({dataset:{choice}})}})}
 function click(href){events.click({target:{closest:()=>({href})}})}
 return {requests,panel,button,window,choose,click,cookieWrites,reloads:()=>reloads,events,storage};
}
let a=boot();assert.equal(a.panel.hidden,false);assert.equal(a.requests.length,0);assert.equal(a.window['ga-disable-G-FD0QDPBPBL'],true);a.choose('reject');assert.equal(a.panel.hidden,true);assert.equal(a.requests.length,0);
a=boot();assert.equal(a.panel.hidden,true);assert.equal(a.requests.length,0);a.button.events.click();assert.equal(a.panel.hidden,false);a.choose('allow');assert.equal(a.requests.length,1);a.choose('allow');assert.equal(a.requests.length,1);let cmds=Array.from(a.window.dataLayer,x=>Array.from(x));assert.equal(cmds[0][2].analytics_storage,'denied');assert.equal(cmds[1][2].analytics_storage,'granted');assert.equal(cmds[1][2].ad_user_data,'denied');assert.equal(cmds.filter(x=>x[0]==='event'&&x[1]==='page_view').length,1);assert.equal(cmds.find(x=>x[0]==='event')[2].page_referrer,'https://example.org/');a.click('https://brainyelephant.com/esol/account/');a.click('https://pay.tide.co/products/example');assert(a.window.dataLayer.some(x=>x[1]==='esol_account_click'));assert(a.window.dataLayer.some(x=>x[1]==='esol_checkout_click'));
for(const path of ['/dictionary/word/internet/','/library/','/esol-terms/'])assert.equal(boot('https://brainyelephant.com'+path).requests.length,1);
for(const path of ['/library/?q=private','/#access_token=secret','/esol/account/','/esol/admin/','/esol/','/apps/great-british-test-1/','/dictionary/search.html','/learn/'])assert.equal(boot('https://brainyelephant.com'+path).requests.length,0,path);
a=boot('https://brainyelephant.com/',{cookies:'_ga=1; _ga_TEST=2; auth_token=keep'});a.choose('reject');assert.equal(a.window['ga-disable-G-FD0QDPBPBL'],true);assert.equal(a.reloads(),1);assert(a.cookieWrites.length>=2);assert(!a.cookieWrites.some(x=>x.startsWith('auth_token')));assert.equal(boot().requests.length,0);
shared.set('be_analytics_consent_v1',JSON.stringify({choice:'allow',time:Date.now()-181*86400000}));a=boot();assert.equal(a.panel.hidden,false);assert.equal(a.requests.length,0);
console.log('PASS: initial denial, persistence, one load, sanitised referrer, both interest events, public paths, private/query exclusions, withdrawal, cookie isolation, expiry.');
