/* Brainy Elephant Solitaire: offline Klondike, draw 1 or 3. */
(function(g){'use strict';
const otherColor=c=>c.s===1||c.s===3,rank=v=>['','A','2','3','4','5','6','7','8','9','10','J','Q','K'][v];
class Game{
constructor(rng=Math.random){this.rng=rng;this.drawCount=1;this.newGame()}
newGame(){let deck=[];for(let s=0;s<4;s++)for(let v=1;v<=13;v++)deck.push({s,v,up:false});for(let i=deck.length-1;i>0;i--){const j=Math.floor(this.rng()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}this.tableau=Array.from({length:7},()=>[]);for(let i=0;i<7;i++)for(let j=0;j<=i;j++){let c=deck.pop();c.up=j===i;this.tableau[i].push(c)}this.stock=deck;this.waste=[];this.foundations=[[],[],[],[]];this.moves=0;this.history=[];this.startedAt=Date.now();this.elapsed=0;this.won=false}
seconds(){return this.won?this.elapsed:Math.max(0,Math.floor((Date.now()-this.startedAt)/1000))}
snapshot(){return JSON.stringify({stock:this.stock,waste:this.waste,tableau:this.tableau,foundations:this.foundations,moves:this.moves,won:this.won,elapsed:this.seconds()})}
save(){return JSON.stringify({version:1,drawCount:this.drawCount,stock:this.stock,waste:this.waste,tableau:this.tableau,foundations:this.foundations,moves:this.moves,won:this.won,elapsed:this.seconds()})}
restore(saved){try{const st=JSON.parse(saved);if(st.version!==1||![1,3].includes(st.drawCount)||!Number.isSafeInteger(st.moves)||st.moves<0||typeof st.won!=='boolean'||!Number.isFinite(st.elapsed)||st.elapsed<0)return false;
if(!Array.isArray(st.stock)||!Array.isArray(st.waste)||!Array.isArray(st.tableau)||st.tableau.length!==7||!Array.isArray(st.foundations)||st.foundations.length!==4)return false;
const all=[st.stock,st.waste,...st.tableau,...st.foundations].flat();if(all.length!==52)return false;const seen=new Set();for(const c of all){if(!c||!Number.isInteger(c.s)||c.s<0||c.s>3||!Number.isInteger(c.v)||c.v<1||c.v>13||typeof c.up!=='boolean')return false;let k=c.s*13+c.v;if(seen.has(k))return false;seen.add(k)}
if(st.stock.some(c=>c.up)||st.waste.some(c=>!c.up)||st.foundations.some((p,i)=>p.some((c,j)=>c.s!==i||c.v!==j+1||!c.up)))return false;
for(const pile of st.tableau){let up=false;for(const c of pile){if(c.up)up=true;else if(up)return false}}if(st.won&&!st.foundations.every(p=>p.length===13))return false;
Object.assign(this,st);this.startedAt=Date.now()-st.elapsed*1000;this.history=[];return true}catch(e){return false}}
remember(){this.history.push(this.snapshot());if(this.history.length>150)this.history.shift()}
undo(){if(!this.history.length)return false;const st=JSON.parse(this.history.pop());Object.assign(this,st);this.startedAt=Date.now()-st.elapsed*1000;return true}
source(type,col,start){if(type==='waste')return this.waste.length?[this.waste.at(-1)]:[];if(type==='foundation')return this.foundations[col]?.length?[this.foundations[col].at(-1)]:[];if(type==='tableau'){const p=this.tableau[col];if(!p||start<0||start>=p.length||!p[start].up)return [];const cards=p.slice(start);for(let i=0;i<cards.length-1;i++)if(!cards[i].up||cards[i].v!==cards[i+1].v+1||otherColor(cards[i])===otherColor(cards[i+1]))return [];return cards}return []}
take(type,col,start){if(type==='waste')return [this.waste.pop()];if(type==='foundation')return [this.foundations[col].pop()];const p=this.tableau[col],cards=p.splice(start);if(p.length&&!p.at(-1).up)p.at(-1).up=true;return cards}
move(type,col,start,targetType,target){const cards=this.source(type,col,start);if(!cards.length||type===targetType&&col===target)return false;
if(targetType==='tableau'){const pile=this.tableau[target];if(!pile)return false;const top=pile.at(-1);if(top?top.v!==cards[0].v+1||otherColor(top)===otherColor(cards[0]):cards[0].v!==13)return false}
else if(targetType==='foundation'){if(cards.length!==1||cards[0].s!==target||this.foundations[target].length!==cards[0].v-1)return false}else return false;
this.remember();const moved=this.take(type,col,start);(targetType==='tableau'?this.tableau[target]:this.foundations[target]).push(...moved);this.moves++;this.checkWin();return true}
draw(){if(!this.stock.length){if(!this.waste.length)return false;this.remember();this.stock=this.waste.reverse().map(c=>({...c,up:false}));this.waste=[];this.moves++;return true}
this.remember();for(let i=0;i<this.drawCount&&this.stock.length;i++){const c=this.stock.pop();c.up=true;this.waste.push(c)}this.moves++;return true}
setDrawCount(n){if(n!==1&&n!==3)throw Error('Invalid draw mode');this.drawCount=n;this.newGame()}
checkWin(){const sec=this.seconds();this.won=this.foundations.every(p=>p.length===13);if(this.won)this.elapsed=sec}
/* Only offer moves that reveal a card, advance foundations, or play from waste.
   Moving an already exposed run back and forth is not progress. */
usefulMove(type,col,start,card){
 if(this.foundations[card.s].length===card.v-1)
   return {type,col,start,target:'foundation',index:card.s};
 if(type==='waste'){
   for(let k=0;k<7;k++){
     const top=this.tableau[k].at(-1);
     if(top ? top.v===card.v+1 && otherColor(top)!==otherColor(card) : card.v===13)
       return {type,col,start,target:'tableau',index:k};
   }
 }
 return null;
}
tableauHint(){
 for(let i=0;i<7;i++){
   const t=this.tableau[i];if(!t.length)continue;
   const c=t.at(-1);
   if(c.up&&this.foundations[c.s].length===c.v-1)
     return {type:'tableau',col:i,start:t.length-1,target:'foundation',index:c.s};
 }
 // Only move tableau stacks when the move exposes a genuinely hidden card.
 for(let i=0;i<7;i++){
   const t=this.tableau[i];
   for(let j=1;j<t.length;j++){
     if(!t[j].up || t[j-1].up || !this.source('tableau',i,j).length)continue;
     const c=t[j];
     for(let k=0;k<7;k++){
       if(k===i)continue;
       const top=this.tableau[k].at(-1);
       if(top ? top.v===c.v+1&&otherColor(top)!==otherColor(c) : c.v===13)
         return {type:'tableau',col:i,start:j,target:'tableau',index:k};
     }
   }
 }
 return null;
}
/* Follow each distinct stock/waste configuration to see whether drawing
   actually exposes a useful waste card, instead of advising endless redeals. */
reachableStockMove(){
 let stock=this.stock.map(c=>({...c})),waste=this.waste.map(c=>({...c}));
 const seen=new Set();
 const key=()=>stock.map(c=>c.s*13+c.v).join(',')+'|'+waste.map(c=>c.s*13+c.v).join(',');
 for(let turns=0;turns<110;turns++){
   const state=key();if(seen.has(state))return null;seen.add(state);
   if(stock.length===0){
     if(!waste.length)return null;
     stock=waste.reverse().map(c=>({...c,up:false}));waste=[];
   }else{
     for(let j=0;j<this.drawCount && stock.length;j++){
       const c=stock.pop();c.up=true;waste.push(c);
     }
   }
   const c=waste.at(-1);
   if(c && this.usefulMove('waste',0,0,c))
     return {type:'stock',card:c,target:'waste'};
 }
 return null;
}
/* Auto-complete only when every remaining card is visible and a
   legal sequence to all four foundations has been verified in advance. */
canAutoFinish(){
 if(this.won||this.stock.length||this.waste.length)return false;
 if(this.tableau.some(p=>p.some(c=>!c.up)))return false;
 const table=this.tableau.map(p=>p.slice()),foundation=this.foundations.map(p=>p.length);
 let moved=0;
 for(let step=0;step<52;step++){
   let changed=false;
   for(const pile of table){
     if(!pile.length)continue;
     const c=pile.at(-1);
     if(foundation[c.s]===c.v-1){foundation[c.s]++;pile.pop();moved++;changed=true;}
   }
   if(!changed)break;
 }
 return moved>0 && foundation.every(n=>n===13);
}
autoFinish(){
 if(!this.canAutoFinish())return false;
 for(let step=0;step<52&&!this.won;step++){
   let changed=false;
   for(let i=0;i<7;i++){
     const pile=this.tableau[i],c=pile.at(-1);
     if(c && this.foundations[c.s].length===c.v-1){
       if(this.move('tableau',i,pile.length-1,'foundation',c.s))changed=true;
     }
   }
   if(!changed)break;
 }
 return this.won;
}
hint(){
 if(this.won)return {type:'won'};
 if(this.canAutoFinish())return {type:'finish'};
 const tableau=this.tableauHint();if(tableau)return tableau;
 if(this.waste.length){
   const c=this.waste.at(-1);
   const move=this.usefulMove('waste',0,0,c);
   if(move)return move;
 }
 const stock=this.reachableStockMove();if(stock)return stock;
 return null;
}
}
g.BrainySolitaire={Game,rank,otherColor};
})(typeof window!=='undefined'?window:globalThis);
