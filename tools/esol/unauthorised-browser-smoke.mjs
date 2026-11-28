import {spawn} from 'node:child_process';
import {chromium} from 'playwright';

const server=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1'],{stdio:'ignore'});
let browser;
try{
 await new Promise(r=>setTimeout(r,1100));
 browser=await chromium.launch({headless:true});
 const page=await browser.newPage();
 let leaked=false;
 page.on('request',r=>{if(r.url().includes('esol-secure-lessons'))leaked=true;});
 await page.route('https://cdn.jsdelivr.net/**',r=>r.fulfill({status:200,contentType:'text/javascript',body:'window.supabase={createClient:()=>({auth:{getUser:async()=>({data:{user:null},error:null})}})};'}));
 await page.goto('http://127.0.0.1:8765/esol/1/',{waitUntil:'networkidle'});
 const text=await page.locator('#app').innerText();
 if(!text.includes('Sign in with your verified ESOL email'))throw Error('Unauthorised access did not stop at sign-in gate: '+text.slice(0,180));
 if(leaked)throw Error('An unauthenticated browser requested paid lessons');
 console.log('PASS Unauthenticated browser cannot load ESOL Entry 1 lessons');
 await page.goto('http://127.0.0.1:8765/esol/final-test/',{waitUntil:'networkidle'});
 const result=await page.locator('#app').innerText();
 if(!result.includes('Sign in with your verified ESOL email'))throw Error('Unauthenticated final practice not gated');
 console.log('PASS Unauthenticated browser cannot load final test');
}finally{await browser?.close();server.kill();}
