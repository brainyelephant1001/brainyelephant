import {ESOL_SUPABASE_URL, ESOL_SUPABASE_PUBLISHABLE_KEY} from "/esol/supabase-config.js";
const app=document.getElementById("app");
function error(msg){app.replaceChildren();const h=document.createElement("h1");h.textContent="ESOL access";const p=document.createElement("p");p.textContent=msg;const a=document.createElement("a");a.href="/esol/account/";a.textContent="Sign in to ESOL";app.append(h,p,a);}
try{
 if(!window.supabase?.createClient)throw new Error("Sign-in service unavailable.");
 const client=window.supabase.createClient(ESOL_SUPABASE_URL,ESOL_SUPABASE_PUBLISHABLE_KEY);
 const {data:{user},error:authError}=await client.auth.getUser();
 if(authError||!user||!user.email_confirmed_at)throw new Error("Sign in with your verified ESOL email before opening a course.");
 window.__BE_ESOL_SESSION_CLIENT=client;
 window.__BE_ESOL_PUBLISHABLE_KEY=ESOL_SUPABASE_PUBLISHABLE_KEY;
 window.__BE_ESOL_PRIVATE_USER={id:user.id,email:user.email};
 for(const path of ["/esol/core.js?v=secure4","/esol/course.js?v=secure4"]){
  await new Promise((resolve,reject)=>{const script=document.createElement("script");script.src=path;script.onload=resolve;script.onerror=()=>reject(Error("Course software unavailable."));document.body.appendChild(script);});
 }
}catch(e){error(e?.message||"ESOL access is temporarily unavailable.");}
