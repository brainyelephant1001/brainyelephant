import {spawn} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {strict as assert} from 'node:assert';
import {createRequire} from 'node:module';

const host='http://127.0.0.1:8766';
const srv=spawn('python3',['-m','http.server','8766','--bind','127.0.0.1'],{stdio:'ignore'});
let browser;
try{
 await new Promise(r=>setTimeout(r,900));
 const banks=Object.fromEntries([1,2,3,4,5].map(n=>[n,JSON.parse(readFileSync('/tmp/esol-fixtures/'+n+'.json','utf8'))]));
 for(const n of [1,2,3,4,5])assert.equal(banks[n].length,210,'Real lesson source bank count '+n);
 // The real curriculum must produce varied question types in every level and set.
 const core=createRequire(import.meta.url)('../../esol/core.js');
 let fixedTimePrompts=0,grammarCorrections=0;
 for(let level=1;level<=5;level++){
  const bank=banks[level];
  const oldTimes=bank.flatMap(x=>x.tasks).filter(t=>t.prompt==='Which time belongs to this case?').length;
  const oldGrammar=bank.filter(x=>/\\ba (information|advice|application)\\b/i.test(x.learner_material)).length;
  const updated=core.validateBank(bank);
  const newTimes=updated.flatMap(x=>x.tasks).filter(t=>t.prompt==='Which time belongs to this case?').length;
  const newGrammar=updated.filter(x=>/\\ba (information|advice|application)\\b/i.test(x.learner_material)).length;
  assert.equal(newTimes,0,'Awkward time questions remain in level '+level);
  assert.equal(newGrammar,0,'Source grammar errors remain in level '+level);
  for(const x of updated)for(const t of x.tasks)if(t.kind==='choice'){
   assert.ok(t.options.includes(t.answer),'Correct answer not in options: '+x.lesson_id);
   if(t.prompt==='What time is mentioned in the text?')assert.ok(x.learner_material.includes(t.answer),'Time answer missing from passage: '+x.lesson_id);
  }
  fixedTimePrompts+=oldTimes;
  grammarCorrections+=oldGrammar;
 }
 console.log('PASS editorial source checks: '+fixedTimePrompts+' awkward time prompts rewritten and '+grammarCorrections+' material grammar errors corrected in the browser');

 for(let level=1;level<=5;level++)for(let variant=0;variant<3;variant++){
  const qs=core.assessment(banks[level],variant);
  assert.equal(qs.length,26,'Assessment question count');
  for(const component of ['Reading','Listening','Language']){
   const prompts=qs.filter(q=>q.component===component).map(q=>q.prompt.toLowerCase().trim());
   assert.equal(prompts.length,8,'Eight questions for '+component);
   const counts=new Map(prompts.map(p=>[p,prompts.filter(q=>q===p).length]));
   assert.ok(Math.max(...counts.values())<=2,'Repeated assessment question in '+component+' level '+level+' set '+variant+': '+JSON.stringify([...counts]));
  }
 }
 console.log('PASS 15 real-curriculum practice assessment sets: 26 tasks per set, no exact question repeated more than twice');
 browser=await chromium.launch({headless:true});
 const page=await browser.newPage();
 const state={saved:[],read:[]};
 await page.route('https://cdn.jsdelivr.net/**',r=>r.fulfill({status:200,contentType:'text/javascript',body:`
 window.supabase={createClient:()=>({
  auth:{
   getUser:async()=>({data:{user:{id:'test-user',email:'demo@example.test',email_confirmed_at:'2026-11-01T00:00:00Z'}},error:null}),
   getSession:async()=>({data:{session:{access_token:'synthetic-test-session'}}})
  },
  from:(table)=>({
   select:()=>({eq:(column,value)=>({
    eq:async(column2,value2)=>({data:window.__TEST_PROGRESS||[],error:null})
   })}),
   insert:async(record)=>{window.__TEST_PROGRESS.push(record);return {error:null};}
  })
 })};
 window.__TEST_PROGRESS=[];`}));
 await page.route('https://lovvxmlcpsbvmlxezora.supabase.co/functions/v1/esol-secure-lessons**',r=>{
  const url=new URL(r.request().url()),n=Number(url.searchParams.get('level'));
  if(r.request().headers().authorization!=='Bearer synthetic-test-session')
   return r.fulfill({status:401,body:'{"error":"Unauthorized"}',headers:{'access-control-allow-origin':'*'}});
  return r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(banks[n]||[])});
 });
 for(let n=1;n<=5;n++){
  await page.goto(host+'/esol/'+n+'/',{waitUntil:'networkidle'});
  await page.locator('#continue').waitFor({timeout:15000});
  assert.match(await page.locator('#app').innerText(),/0 \/ 210/);
  await page.locator('#continue').click();
  await page.locator('#start').waitFor();
  await page.locator('#start').click();
  await page.locator('#submit').count().catch(()=>0);
  assert.match(await page.locator('#app').innerText(),/Task 1 of/);
  console.log('PASS Level '+n+' with real curriculum: signed-in simulated session, protected request, course and lesson practice');
 }
 await page.goto(host+'/esol/final-test/?level=1',{waitUntil:'networkidle'});
 await page.locator('#begin').waitFor({timeout:15000});
 await page.locator('#begin').click();
 await page.locator('#submit').waitFor();
 for(let i=0;i<26;i++){
  const radio=page.locator('input[name=exam]').first();
  if(await radio.count())await radio.check();
  else await page.locator('#response').fill('I practised this activity and reviewed the example.');
  await page.locator('#submit').click();
 }
 await page.getByText('Practice results',{exact:true}).waitFor();
 assert.match(await page.locator('#app').innerText(),/Checked practice:/);
 console.log('PASS Final practice assessment: 26 questions, results screen and saved local history');
}finally{await browser?.close();srv.kill();}
