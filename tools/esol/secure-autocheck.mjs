import {readFileSync,existsSync} from 'node:fs';
import {assert} from 'node:console';
import {strict as test} from 'node:assert';
const root=process.cwd();
const file=(p)=>readFileSync(p,'utf8');
const checks=[];
function check(name,fn){try{fn();checks.push([name,'PASS']);console.log('PASS',name);}catch(e){checks.push([name,'FAIL']);console.error('FAIL',name,e.message);process.exitCode=1;}}
const levels=[1,2,3,4,5];
check('All five gated course pages exist',()=>{
 for(const n of levels){const p=`esol/${n}/index.html`;test.ok(existsSync(p),p);test.ok(file(p).includes('/esol/secure-gate.js'),p);}
});
check('Student dashboard, final test and guide use auth gate',()=>{
 for(const p of ['esol/index.html','esol/final-test/index.html','esol/portfolio/index.html','esol/guide/index.html']){
  test.ok(file(p).includes('/esol/secure-gate.js'),p);
 }
});
check('No paid lesson bank is published on this branch',()=>{
 for(const n of levels)test.equal(existsSync(`esol/${n}/assets/lessons.json`),false);
});
check('Lesson fetch uses authenticated Edge Function',()=>{
 const c=file('esol/course.js');
 test.ok(c.includes('esol-secure-lessons'));
 test.ok(c.includes('session.access_token'));
 test.ok(!c.includes("fetch(BASE+n+'/assets/lessons.json'"));
});
check('Progress sync uses Supabase table, not retired backend',()=>{
 const c=file('esol/course.js');
 test.ok(c.includes("from('be_esol_progress')"));
 test.ok(c.includes('async function saveProgress('));
 test.ok(!c.includes('/api/esol/progress'));
});
check('Sign-in gate validates a user before loading course code',()=>{
 const c=file('esol/secure-gate.js');
 test.ok(c.includes('client.auth.getUser()'));
 test.ok(c.includes('email_confirmed_at'));
 test.ok(c.indexOf('client.auth.getUser()')<c.indexOf('document.createElement("script")'));
});
check('Public site does not accept payments before launch',()=>{
 const c=file('index.html');
 test.ok(c.includes('Enrolment opening soon'));
 test.ok(!c.includes('href="https://pay.tide.co/products/'));
});
console.log(`Summary: ${checks.filter(x=>x[1]==='PASS').length}/${checks.length} passed`);
