const fs = require('fs'), path = require('path');
global.window = { addEventListener(){}, scrollTo(){} }; global.document = {}; const store = {};
global.localStorage = { getItem:k => store[k] || null, setItem:(k,v) => store[k] = v, removeItem:k => delete store[k] };
const src = ['data','game','events-core','events-history','events-life'].map(f => fs.readFileSync(path.join(__dirname,'../js/'+f+'.js'),'utf8')).join('\n');
eval(src + `;function render(){}; indexEvents();
const a15=[],a18=[],hs={},uni={};
for (let i=0;i<300;i++){ draft=null; drawDraft(); newGame(); let g=0;
  while (S.phase==='play' && g++<3000){ if(S.age===15 && S.cur.items.every(x=>!x.done)) a15.push(S.st.smarts); if(S.age===18&&S.cur.items.every(x=>!x.done)) a18.push(S.st.smarts);
    const it=progress(); if (it){ const o=it.opts[Math.floor(Math.random()*it.opts.length)]; choose(o.i);} else endYear(); if (S.age===19 && !S._r){S._r=1; uni[S.uni?S.uni.replace(/（.*/,''):S.edu]=(uni[S.uni?S.uni.replace(/（.*/,''):S.edu]||0)+1;} }
  hs[S.school]=(hs[S.school]||0)+1; }
const med=a=>a.sort((x,y)=>x-y)[Math.floor(a.length/2)];
console.log('smarts15',med(a15),'smarts18',med(a18)); console.log(hs); console.log(uni);
`);
