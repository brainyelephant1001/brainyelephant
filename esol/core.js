(function(root){
'use strict';
const VERSION=3,LEVELS=['Entry Level 1','Entry Level 2','Entry Level 3','Level 1','Level 2'];
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function cleanSourceEnglish(s){
 return String(s??'').replace(/\ba (information|advice|application)\b/gi,(match,word)=>
  (match[0]==='A'?'An ':'an ')+word);
}
function reviseQuestion(t){
 if(t.prompt==='Which time belongs to this case?'){
  t.prompt='What time is mentioned in the text?';
  t.explanation=t.explanation||'Find the time in the passage and choose the matching answer.';
 }
 if(t.prompt==='What should the reader bring?'){
  t.prompt='What item does the text say to bring?';
 }
 if(t.prompt==='Why does the notice show an event heading, date and time?'){
  t.prompt='Why are the date and time written on the notice?';
  t.options=['To show when the session takes place.','To tell people what to bring.','To give the name of the contact person.'];
  t.answer='To show when the session takes place.';
  t.explanation='The date and time tell people when the session is happening.';
 }
 return t;
}
function validateBank(data){if(!Array.isArray(data)||data.length!==210)throw Error('A course must contain 210 lessons.');const ids=new Set();for(const x of data){if(!x.lesson_id||ids.has(x.lesson_id))throw Error('Invalid lesson ID.');ids.add(x.lesson_id);if(!x.learner_material||!Array.isArray(x.tasks)||!x.tasks.length)throw Error('Missing material or tasks: '+x.lesson_id);for(const t of x.tasks){if(!t.prompt)throw Error('Missing task prompt.');if(t.kind==='choice'){if(!Array.isArray(t.options)||t.options.length<3||new Set(t.options).size!==t.options.length||!t.options.includes(t.answer)||!t.explanation)throw Error('Invalid choice task: '+x.lesson_id);}else if(t.kind==='form'){if(!Array.isArray(t.fields)||!t.fields.length||!t.model)throw Error('Invalid form task.');}else if(t.kind!=='response'||!t.model)throw Error('Invalid response task.');}}
for(const x of data){
 x.learner_material=cleanSourceEnglish(x.learner_material);
 for(const t of x.tasks){
  if(t.material)t.material=cleanSourceEnglish(t.material);
  if(t.kind==='choice')reviseQuestion(t);
 }
}
return data;}
function formErrors(t,value){let data;try{data=JSON.parse(value||'{}')}catch{return ['Enter the form fields.']}const errors=[];for(const f of t.fields){const required=f.required||(f.required_if&&data[f.required_if.field]===f.required_if.value);const v=String(data[f.id]||'').trim();if(required&&v.length<2)errors.push('Complete: '+f.label);if(v&&f.expected&&v!==f.expected)errors.push('Copy the case detail accurately: '+f.label);if(v&&f.options&&!f.options.includes(v))errors.push('Choose a listed option: '+f.label);if(v&&f.id==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))errors.push('Use an email format such as alex@example.invalid.');if(v&&f.id==='phone'&&v.replace(/\D/g,'').length<8)errors.push('Use at least eight fictional phone digits.');}return errors;}
function taskReady(t,draft,i){return t.kind==='choice'?draft.checked?.[i]===true&&draft.answers?.[i]===t.answer:t.kind==='form'?formErrors(t,draft.answers?.[i]).length===0:String(draft.answers?.[i]||'').trim().length>=3;}
function ready(x,draft){return x.tasks.every((t,i)=>taskReady(t,draft,i));}
function empty(){return {version:VERSION,lessons:{},assessments:[]};}
function validateImport(v,ids){if(!v||v.version!==VERSION||!v.lessons||typeof v.lessons!=='object'||Array.isArray(v.lessons))throw Error('This is not a compatible ESOL progress file.');const out=empty();for(const [id,d] of Object.entries(v.lessons)){if(!ids.has(id))throw Error('Unknown lesson in import: '+id);if(!d||typeof d!=='object')throw Error('Invalid lesson record.');out.lessons[id]={answers:{},checked:{},review:{},complete:d.complete===true,feedback:typeof d.feedback==='string'?d.feedback.slice(0,10000):'',updated:typeof d.updated==='string'?d.updated:''};for(const key of ['answers','checked','review']){for(const [i,value] of Object.entries(d[key]||{})){if(!/^\d{1,2}$/.test(i))throw Error('Invalid task index.');if(key==='answers'){if(typeof value!=='string'||value.length>50000)throw Error('Invalid response.');out.lessons[id][key][i]=value;}else out.lessons[id][key][i]=value===true;}}}if(v.assessments!==undefined&&!Array.isArray(v.assessments))throw Error('Invalid assessment history.');out.assessments=(v.assessments||[]).slice(-30).map(a=>{if(!a||typeof a!=='object'||![1,2,3,4,5].includes(a.level)||!Array.isArray(a.questions)||!Array.isArray(a.answers)||a.questions.length>40||a.answers.some(v=>typeof v!=='string'||v.length>50000)||a.questions.some(t=>!t||typeof t.prompt!=='string'||!['choice','response'].includes(t.kind)))throw Error('Invalid assessment record.');return a;});if(v.activeAssessment){const a=v.activeAssessment;if(![1,2,3,4,5].includes(a.level)||![0,1,2].includes(a.variant)||!Number.isInteger(a.index)||a.index<0||a.index>26||!Array.isArray(a.answers)||a.answers.some(v=>v!==null&&typeof v!=='string'))throw Error('Invalid saved assessment.');out.activeAssessment=a;}return out;}
function questionFamily(prompt){
 const value=String(prompt||'').toLowerCase().trim().replace(/\s+/g,' ');
 if(/lower.case form of/.test(value))return 'letter-case';
 if(/(which time belongs|at what time|what time is|what is the time)/.test(value))return 'time-reading';
 return value.replace(/\b(?:amina|omar|sara|ben|asha|leo|nadia|tom|lina|ali)\b/g,'{name}');
}
function assessment(data,variant=0){
 const result=[],variantNumber=Number.isInteger(variant)?variant:0;
 const already=new Set(),familyCounts=new Map(),stageCounts=new Map(),topicCounts=new Map(),answerCounts=new Map();
 for(const [section,component] of [['Reading','Reading'],['Speaking & Listening','Listening'],['Writing','Language']]){
  const candidates=data.filter(x=>x.section===section).flatMap((lesson,idx)=>
   lesson.tasks.filter(t=>t.kind==='choice').map((question,qidx)=>({
    lesson,question,idx,qidx,
    prompt:String(question.prompt||'').trim().toLowerCase(),
    family:questionFamily(question.prompt)
   })));
  if(candidates.length<8)throw Error('Not enough practice questions for '+section);
  const chosenLessons=new Set();
  for(let i=0;i<8;i++){
   let best=null,bestScore=-Infinity;
   for(const item of candidates){
    const id=item.lesson.lesson_id+':'+item.qidx;
    if(already.has(id)||chosenLessons.has(item.lesson.lesson_id))continue;
    const stage=item.lesson.stage,topic=item.lesson.topic;
    const exactCount=result.filter(r=>r.component===component&&String(r.prompt).toLowerCase()===item.prompt).length;
    const familyCount=familyCounts.get(component+':'+item.family)||0;
    const stageCount=stageCounts.get(component+':'+stage)||0;
    const topicCount=topicCounts.get(component+':'+topic)||0;
    const answerCount=answerCounts.get(component+':'+String(item.question.answer))||0;
    // Strongly favour varied question types, then spread questions across course stages.
    // Rotating the tie-breaker makes practice sets different without randomness.
    const offset=(item.idx*11+item.qidx*7+variantNumber*23+i*13)%97;
    const score=-(exactCount*100)-(familyCount*60)-(stageCount*18)-(topicCount*4)-(answerCount*2)+offset/100;
    if(score>bestScore){best=item;bestScore=score;}
   }
   if(!best)throw Error('Unable to assemble assessment for '+section);
   const x=best.lesson,t=best.question;
   const improved=t.prompt==='Why does the notice show an event heading, date and time?'
    ? {...t,prompt:'Why are the date and time written on the notice?',
      options:['To show when the session takes place.','To tell people what to bring.','To give the name of the contact person.'],
      answer:'To show when the session takes place.',
      explanation:'The date and time tell people when the session is happening.'}
    : t;
   result.push({...improved,component,material:x.learner_material,visual:x.visual,lesson_id:x.lesson_id,audio_id:component==='Listening'?x.lesson_id:null});
   already.add(x.lesson_id+':'+best.qidx);
   chosenLessons.add(x.lesson_id);
   for(const [m,key] of [[familyCounts,component+':'+best.family],[stageCounts,component+':'+x.stage],[topicCounts,component+':'+x.topic],[answerCounts,component+':'+String(t.answer)]])m.set(key,(m.get(key)||0)+1);
  }
 }
 const w=data.filter(x=>x.section==='Writing')[60+variantNumber],sp=data.filter(x=>x.section==='Speaking & Listening')[60+variantNumber];
 return [...result,{...w.tasks.filter(t=>t.kind==='response').slice(-2)[0],component:'Writing review',material:w.learner_material,lesson_id:w.lesson_id},{...sp.tasks.find(t=>t.spoken),component:'Speaking review',material:sp.learner_material,audio_id:sp.lesson_id,lesson_id:sp.lesson_id}];
}

const api={VERSION,LEVELS,esc,validateBank,formErrors,taskReady,ready,empty,validateImport,assessment};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.EsolCore=api;
})(typeof window==='undefined'?globalThis:window);
