/* Brainy Elephant Scientific Calculator — offline calculation core. */
(function(global){'use strict';
function factorial(n){if(!Number.isInteger(n)||n<0||n>170)throw Error('Factorial requires 0–170');let x=1;for(let k=2;k<=n;k++)x*=k;return x;}
function calculate(raw,{degrees=true,ans=0}={}){
 const str=String(raw).replace(/\s+/g,'');if(!str) return 0;if(str.length>300)throw Error('Expression too long');
 const tok=[];let i=0;
 while(i<str.length){let s=str.slice(i);let n=s.match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/);if(n){tok.push(['num',Number(n[0])]);i+=n[0].length;continue;}
 let w=s.match(/^(?:sqrt|sin|cos|tan|asin|acos|atan|log|ln|abs|Ans|pi|e)(?![A-Za-z])/);if(w){tok.push(['word',w[0]]);i+=w[0].length;continue;}
 if('+-*/^()%!'.includes(str[i])){tok.push(['op',str[i]]);i++;continue;}throw Error('Invalid input');}
 tok.push(['end','']);let p=0,peek=()=>tok[p][1],take=()=>tok[p++];
 function atom(){const [type,val]=take();if(type==='num')return val;
 if(val==='('){const a=expr();if(peek()!==')')throw Error('Missing closing bracket');take();return a;}
 if(type==='word'){
 if(val==='pi')return Math.PI;if(val==='e')return Math.E;if(val==='Ans')return ans;
 if(peek()!=='(')throw Error('Use function(…)');take();const v=expr();if(peek()!==')')throw Error('Missing closing bracket');take();
 const rad=degrees?v*Math.PI/180:v, inv=degrees?180/Math.PI:1;
 switch(val){case 'sin':return Math.sin(rad);case 'cos':return Math.cos(rad);case 'tan':return Math.tan(rad);case 'asin':return Math.asin(v)*inv;case 'acos':return Math.acos(v)*inv;case 'atan':return Math.atan(v)*inv;case 'sqrt':return Math.sqrt(v);case 'ln':return Math.log(v);case 'log':return Math.log10(v);case 'abs':return Math.abs(v);}
 }throw Error('Incomplete expression');}
 function unary(){if(peek()==='+'){take();return unary();}if(peek()==='-'){take();return -unary();}return power();}
 function power(){let v=atom();while(peek()==='!'||peek()==='%'){let op=take()[1];v=op==='!'?factorial(v):v/100;}
 if(peek()==='^'){take();v=Math.pow(v,unary());}return v;}
 function term(){let v=unary();while(peek()==='*'||peek()==='/'){let op=take()[1],n=unary();v=op==='*'?v*n:v/n;}return v;}
 function expr(){let v=term();while(peek()==='+'||peek()==='-'){let op=take()[1],n=term();v=op==='+'?v+n:v-n;}return v;}
 let result=expr();if(peek()!=='')throw Error('Unexpected input');if(!Number.isFinite(result))throw Error('Undefined result');if(Math.abs(result)<1e-12)result=0;return Number(result.toPrecision(13));
}
global.BrainyCalculator={calculate,factorial};
})(typeof window!=='undefined'?window:globalThis);
